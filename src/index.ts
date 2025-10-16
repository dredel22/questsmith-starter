import { Devvit } from '@devvit/public-api';
import { isLikelyImageUrl } from './lib/validation';

type Submission = {
  userId: string;
  username: string;
  imageUrl: string;
  title: string;
  createdAt: number;
  questId: string;
};

const KV = Devvit.kv;

const questKey = (subreddit: string) => `activeQuest:${subreddit}`;
const submissionsKey = (questId: string) => `submissions:${questId}`;

Devvit.addMenuItem({
  label: 'QuestSmith: Post Quest Thread',
  location: 'subreddit',
  onPress: async (_event, context) => {
    const subreddit = context.subredditName;
    if (!subreddit) {
      await context.ui.showToast({ text: 'No subreddit context found.' });
      return;
    }
    const questId = `q_${Date.now()}`;
    await KV.put(questKey(subreddit), questId);

    const post = await context.reddit.submitPost({
      title: `Quest: Weekly Photo Hunt (${new Date().toLocaleDateString()})`,
      subredditName: subreddit,
      kind: 'self',
      text: `**Prompt:** Post a photo that fits this week's theme.\n\nUse the "Submit Entry" action below.`,
    });

    await context.ui.showToast({ text: `Quest thread posted: ${post.id}` });
  },
});

Devvit.addAction({
  context: ['post'],
  label: 'Submit Entry',
  description: 'Submit to the current quest',
  onPress: async (event, context) => {
    const subreddit = context.subredditName;
    if (!subreddit) {
      await context.ui.showToast({ text: 'No subreddit context found.' });
      return;
    }
    const currentQuestId = await KV.get<string>(questKey(subreddit));
    if (!currentQuestId) {
      await context.ui.showToast({ text: 'No active quest right now.' });
      return;
    }

    const form = await context.ui.showForm({
      title: 'Submit Entry',
      fields: [
        { type: 'string', label: 'Title', name: 'title', required: true },
        { type: 'string', label: 'Image URL', name: 'imageUrl', required: true },
      ],
    });

    const title = String(form.values.title ?? '').trim();
    const imageUrl = String(form.values.imageUrl ?? '').trim();

    // Basic image URL validation
    if (!isLikelyImageUrl(imageUrl)) {
      await context.ui.showToast({
        text: 'Please enter a direct image URL ending in .png/.jpg/.jpeg/.gif/.webp'
      });
      return;
    }

    const user = await context.reddit.getUserById(context.userId!);
    const submission: Submission = {
      userId: context.userId!,
      username: user?.name ?? 'unknown',
      imageUrl,
      title,
      createdAt: Date.now(),
      questId: currentQuestId,
    };

    const key = submissionsKey(currentQuestId);
    const list = (await KV.get<Submission[]>(key)) ?? [];
    list.push(submission);
    await KV.put(key, list);

    await context.ui.showToast({ text: 'Submission received!' });

    if (event.postId) {
      await context.reddit.submitComment({
        id: event.postId,
        text: `✅ **${submission.username}** submitted: *${submission.title}*\n\n${submission.imageUrl}`,
      });
    }
  },
});

// Enable APIs
Devvit.configure({ redditAPI: true, kvStore: true, ui: true });

export default Devvit;
