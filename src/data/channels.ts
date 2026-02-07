export interface Channel {
  id: string;
  name: string;
  type: 'channel' | 'dm';
  avatar?: string;
}

export const channels: Channel[] = [
  { id: 'general', name: 'general', type: 'channel' },
  { id: 'engineering', name: 'engineering', type: 'channel' },
  { id: 'design', name: 'design', type: 'channel' },
  { id: 'random', name: 'random', type: 'channel' },
  { id: 'dm-sarah', name: 'Sarah Chen', type: 'dm', avatar: 'SC' },
  { id: 'dm-alex', name: 'Alex Rivera', type: 'dm', avatar: 'AR' },
  { id: 'dm-jordan', name: 'Jordan Lee', type: 'dm', avatar: 'JL' },
];
