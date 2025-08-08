import { StoryClient } from '@story-protocol/core-sdk';

export async function swapToken({ wallet, amount, from, to }) {
  const client = await StoryClient.init({
    chain: 'storyAeneid',
    rpcUrl: 'https://aeneid.storyrpc.io'
  });
  // Implementasi swap di sini
  // return { hash: '0x123...' }
}
