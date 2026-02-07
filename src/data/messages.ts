export interface Message {
  id: string;
  channelId: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
}

export const messages: Message[] = [
  // #general
  {
    id: '1',
    channelId: 'general',
    author: 'Sarah Chen',
    avatar: 'SC',
    text: 'Good morning everyone! Reminder: standups are moving to 10am starting next week.',
    time: '9:02 AM',
  },
  {
    id: '2',
    channelId: 'general',
    author: 'Alex Rivera',
    avatar: 'AR',
    text: 'Thanks for the heads up, Sarah. Works better for my schedule actually.',
    time: '9:05 AM',
  },
  {
    id: '3',
    channelId: 'general',
    author: 'Jordan Lee',
    avatar: 'JL',
    text: 'Sounds good to me. Also, anyone seen the updated project timeline?',
    time: '9:12 AM',
  },

  // #engineering
  {
    id: '4',
    channelId: 'engineering',
    author: 'Alex Rivera',
    avatar: 'AR',
    text: 'PR #247 is ready for review. It fixes the pagination bug on the dashboard.',
    time: '10:30 AM',
  },
  {
    id: '5',
    channelId: 'engineering',
    author: 'Sarah Chen',
    avatar: 'SC',
    text: "I'll take a look after lunch. Want me to also check the edge case with empty results?",
    time: '10:45 AM',
  },
  {
    id: '6',
    channelId: 'engineering',
    author: 'Jordan Lee',
    avatar: 'JL',
    text: 'Just deployed the staging build. Let me know if anything looks off.',
    time: '11:15 AM',
  },

  // #design
  {
    id: '7',
    channelId: 'design',
    author: 'Jordan Lee',
    avatar: 'JL',
    text: 'New mockups for the settings page are in Figma. Feedback welcome!',
    time: '2:00 PM',
  },
  {
    id: '8',
    channelId: 'design',
    author: 'Sarah Chen',
    avatar: 'SC',
    text: 'These look great. One thought \u2014 can we make the toggle labels a bit more descriptive?',
    time: '2:20 PM',
  },

  // #random
  {
    id: '9',
    channelId: 'random',
    author: 'Alex Rivera',
    avatar: 'AR',
    text: 'Anyone tried that new coffee place on 5th? Highly recommend the cold brew.',
    time: '12:30 PM',
  },
  {
    id: '10',
    channelId: 'random',
    author: 'Jordan Lee',
    avatar: 'JL',
    text: "I went yesterday! The pastries are amazing too.",
    time: '12:45 PM',
  },

  // DM - Sarah
  {
    id: '11',
    channelId: 'dm-sarah',
    author: 'Sarah Chen',
    avatar: 'SC',
    text: 'Hey, do you have a minute to chat about the API changes?',
    time: '3:00 PM',
  },
  {
    id: '12',
    channelId: 'dm-sarah',
    author: 'You',
    avatar: 'IJ',
    text: 'Sure! Let me wrap up what I\u2019m working on and I\u2019ll ping you.',
    time: '3:05 PM',
  },

  // DM - Alex
  {
    id: '13',
    channelId: 'dm-alex',
    author: 'Alex Rivera',
    avatar: 'AR',
    text: 'Wanted to check in on the deployment script. Any updates?',
    time: '4:00 PM',
  },

  // DM - Jordan
  {
    id: '14',
    channelId: 'dm-jordan',
    author: 'Jordan Lee',
    avatar: 'JL',
    text: 'Quick question \u2014 are we still targeting Friday for the release?',
    time: '11:00 AM',
  },
  {
    id: '15',
    channelId: 'dm-jordan',
    author: 'You',
    avatar: 'IJ',
    text: "That\u2019s the plan. I\u2019ll confirm with the team after standup.",
    time: '11:10 AM',
  },
];
