export type QuestionCategory = 'Data Structures' | 'Algorithms' | 'System Design';
export type QuestionDifficulty = 'Easy' | 'Medium' | 'Hard';
export type QuestionStatus = 'Not Started' | 'In Progress' | 'Completed';

export type Question = {
  id: string;
  title: string;
  description: string;
  category: QuestionCategory;
  difficulty: QuestionDifficulty;
  status: QuestionStatus;
  code: string;
};

export const questions: Question[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    category: 'Algorithms',
    difficulty: 'Easy',
    status: 'Completed',
    code: `function twoSum(nums, target) {\n  // Write your code here\n}`,
  },
  {
    id: 'reverse-linked-list',
    title: 'Reverse Linked List',
    description: 'Given the `head` of a singly linked list, reverse the list, and return the reversed list.',
    category: 'Data Structures',
    difficulty: 'Easy',
    status: 'In Progress',
    code: `function reverseList(head) {\n  // Write your code here\n}`,
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    description: 'Given a sorted array of integers `nums` and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return -1.',
    category: 'Algorithms',
    difficulty: 'Easy',
    status: 'Not Started',
    code: `function search(nums, target) {\n  // Write your code here\n}`,
  },
  {
    id: 'lru-cache',
    title: 'LRU Cache',
    description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the `LRUCache` class.',
    category: 'Data Structures',
    difficulty: 'Medium',
    status: 'Not Started',
    code: `class LRUCache {\n  constructor(capacity) {\n    // Write your code here\n  }\n\n  get(key) {\n    // Write your code here\n  }\n\n  put(key, value) {\n    // Write your code here\n  }\n}`,
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    description: 'Implement the merge sort algorithm to sort an array of integers in ascending order.',
    category: 'Algorithms',
    difficulty: 'Medium',
    status: 'In Progress',
    code: `function mergeSort(arr) {\n  // Write your code here\n}`,
  },
  {
    id: 'design-tinyurl',
    title: 'Design TinyURL',
    description: 'Design a system like TinyURL, a URL shortening service where you enter a URL and it returns a short URL. Explain the design choices for the components, database schema, and APIs.',
    category: 'System Design',
    difficulty: 'Hard',
    status: 'Not Started',
    code: `// Provide a system design explanation for TinyURL.\n// Consider aspects like:\n// 1. API endpoints (shortening, redirection)\n// 2. URL shortening algorithm (hash-based, counter-based)\n// 3. Database schema\n// 4. Scalability (handling high traffic)\n// 5. Caching strategies`,
  },
  {
    id: 'implement-queue-using-stacks',
    title: 'Implement Queue using Stacks',
    description: 'Implement a first in, first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty).',
    category: 'Data Structures',
    difficulty: 'Easy',
    status: 'Completed',
    code: `class MyQueue {\n  constructor() {\n    // Write your code here\n  }\n\n  push(x) {\n    // Write your code here\n  }\n\n  pop() {\n    // Write your code here\n  }\n\n  peek() {\n    // Write your code here\n  }\n\n  empty() {\n    // Write your code here\n  }\n}`,
  },
  {
    id: 'word-break',
    title: 'Word Break',
    description: 'Given a string `s` and a dictionary of strings `wordDict`, return `true` if `s` can be segmented into a space-separated sequence of one or more dictionary words.',
    category: 'Algorithms',
    difficulty: 'Medium',
    status: 'Not Started',
    code: `function wordBreak(s, wordDict) {\n  // Write your code here\n}`,
  },
    {
    id: 'design-twitter',
    title: 'Design Twitter',
    description: 'Design a simplified version of Twitter where users can post tweets, follow/unfollow another user, and see the 10 most recent tweets in their news feed. Explain your design choices.',
    category: 'System Design',
    difficulty: 'Hard',
    status: 'In Progress',
    code: `// Provide a system design explanation for a simplified Twitter.\n// Consider aspects like:\n// 1. Core APIs (postTweet, getNewsFeed, follow, unfollow)\n// 2. Database schema for users, tweets, and follows\n// 3. News feed generation (push vs. pull model)\n// 4. Scalability and performance optimizations`,
  },
];
