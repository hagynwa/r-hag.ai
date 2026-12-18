/**
 * Sample data for the mock product screens and the demo video.
 * Every name and number here is fictional (generic business names,
 * obviously fake +972 50-000-000x numbers). No real customers.
 */
export type TenantId = 'bakery' | 'dental' | 'hair';

export interface Tenant {
  id: TenantId;
  name: string;
  initials: string;
  color: string;
  phone: string;
  category: string;
  connected: boolean;
}

export const TENANTS: Record<TenantId, Tenant> = {
  bakery: { id: 'bakery', name: 'Demo Bakery', initials: 'DB', color: '#d97706', phone: '+972 50-000-0001', category: 'Bakery & café', connected: true },
  dental: { id: 'dental', name: 'Sample Dental Clinic', initials: 'SD', color: '#2563eb', phone: '+972 50-000-0002', category: 'Dental clinic', connected: true },
  hair: { id: 'hair', name: 'Example Hair Studio', initials: 'EH', color: '#9333ea', phone: '+972 50-000-0003', category: 'Hair salon', connected: false },
};

export const USER_EMAIL = 'owner@example.com';

export interface Msg {
  from: 'customer' | 'agent' | 'human';
  text: string;
  time: string;
}

export interface Thread {
  id: string;
  name: string;
  phone: string;
  preview: string;
  time: string;
  unread?: number;
  status: 'Agent' | 'Human' | 'Resolved';
  messages: Msg[];
}

export const THREADS: Record<'bakery' | 'dental', Thread[]> = {
  bakery: [
    {
      id: 'b1',
      name: 'Customer · Noa',
      phone: '+972 50-000-0101',
      preview: 'Great, thank you! See you Friday.',
      time: '10:42',
      status: 'Agent',
      messages: [
        { from: 'customer', text: 'Hi! Are you open on Friday? I would like to order a birthday cake.', time: '10:40' },
        { from: 'agent', text: 'Hi Noa! Yes, on Friday we are open 7:00–14:00. Happy to help with a birthday cake. Which size do you need: 8 or 12 servings?', time: '10:40' },
        { from: 'customer', text: '12 servings, chocolate please. Pickup at 12:00.', time: '10:41' },
        { from: 'agent', text: 'Noted: chocolate cake, 12 servings, pickup Friday at 12:00. A team member will confirm the order shortly. Anything else?', time: '10:41' },
        { from: 'customer', text: 'Great, thank you! See you Friday.', time: '10:42' },
      ],
    },
    { id: 'b2', name: 'Customer · Daniel', phone: '+972 50-000-0102', preview: 'Do you have gluten-free bread?', time: '09:15', status: 'Agent', unread: 1, messages: [] },
    { id: 'b3', name: 'Customer · Maya', phone: '+972 50-000-0103', preview: 'Agent: We deliver within 5 km…', time: 'Yesterday', status: 'Resolved', messages: [] },
    { id: 'b4', name: 'Customer · Yossi', phone: '+972 50-000-0104', preview: 'I need to change my order', time: 'Yesterday', status: 'Human', messages: [] },
    { id: 'b5', name: 'Customer · Tamar', phone: '+972 50-000-0105', preview: 'Agent: Our sourdough is baked daily…', time: 'Mon', status: 'Resolved', messages: [] },
  ],
  dental: [
    {
      id: 'd1',
      name: 'Patient · Avi',
      phone: '+972 50-000-0201',
      preview: 'Agent: Tuesday at 16:30 is available…',
      time: '11:05',
      status: 'Agent',
      messages: [
        { from: 'customer', text: 'Hello, I need a cleaning appointment next week.', time: '11:03' },
        { from: 'agent', text: 'Hello Avi! I can offer Tuesday at 16:30 or Thursday at 09:00. Which works for you?', time: '11:04' },
        { from: 'customer', text: 'Tuesday please.', time: '11:04' },
        { from: 'agent', text: 'Tuesday at 16:30 is available. I passed your request to the clinic team; they will confirm by message.', time: '11:05' },
      ],
    },
    { id: 'd2', name: 'Patient · Rina', phone: '+972 50-000-0202', preview: 'Is the clinic open on Sunday?', time: '10:20', status: 'Agent', unread: 2, messages: [] },
    { id: 'd3', name: 'Patient · Omer', phone: '+972 50-000-0203', preview: 'I have tooth pain, can I come today?', time: '08:47', status: 'Human', messages: [] },
    { id: 'd4', name: 'Patient · Lior', phone: '+972 50-000-0204', preview: 'Agent: Parking is available behind…', time: 'Yesterday', status: 'Resolved', messages: [] },
  ],
};
