import { Devvit } from '@devvit/public-api';
import { isLikelyImageUrl } from './lib/validation';

// Current SDK types don’t include a `ui` toggle, so only enable these:
Devvit.configure({ redditAPI: true, kvStore: true });

// Fallback so this compiles across SDK versions.
const KV: any = (Devvit as any).kv ?? (Devvit as any).kvStore;

const questKey = (subreddit: string) => `activeQuest:${subreddit}`;
const submissionsKey = (questId: string) => `submissions:${questId}`;

// Menu item to post the weekly quest thread
Devvit.addMenuItem({
  label: 'QuestSmith: Post Quest Thread',
  location: 'subreddit',
  onPress: async (_event: any, context: any) => {
    const subreddit = context?.subredditName ?? '';
    if (!subreddit) {
      await context.ui.showToast({ text: 'No subreddit context' });
      return;
    }

    const questId = `q_${Date.now()}`;
    await KV.put(questKey(subreddit), questId);

    // Simple text post (cast as any to avoid strict SDK type mismatch for now)
    const post = await (context.reddit as any).submitPost({
      title: `Weekly Photo Hunt (${new Date().toLocaleDateString()})`,
      subredditName: subreddit,
      text: `**Prompt:** Post a photo that fits this week's theme.\n\nUse the "Submit Entry" action below.`,
    } as any);

    await context.ui.showToast({ text: `Quest thread posted: ${post?.id ?? ''}` });
  },
});

// NOTE: The older example used Devvit.addAction; it’s disabled here until we
// align with the current SDK APIs. We’ll wire it up after we confirm a clean build.

export default Devvit;
