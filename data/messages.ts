export type Contact = {
  id: string;
  name: string;
  online: boolean;
  role: string;
};

export type ChatMessage = {
  id: string;
  from: string;
  to: string;
  text: string;
  timestamp: string;
};

export const CONTACTS: Contact[] = [
  { id: "admin", name: "Admin", online: true, role: "Systems" },
  { id: "it", name: "IT Support", online: true, role: "Helpdesk" },
  { id: "hr", name: "HR: Vanesa Zonk", online: false, role: "People Ops" },
];

export const CONVERSATIONS: Record<string, ChatMessage[]> = {
  admin: [
    {
      id: "a1",
      from: "Admin",
      to: "You",
      text: "Reminder: mailbox migration runs in single-user maintenance mode tonight.",
      timestamp: "08:12",
    },
    {
      id: "a2",
      from: "Admin",
      to: "You",
      text: "Legacy login names still follow corporate mail alias rules.",
      timestamp: "08:14",
    },
  ],
  it: [
    {
      id: "i1",
      from: "IT Support",
      to: "You",
      text: "Ticket #4402 resolved. Naming standard is first.last for all internal accounts.",
      timestamp: "09:03",
    },
    {
      id: "i2",
      from: "IT Support",
      to: "You",
      text: "If your badge says OStone, your login is usually expanded to first.last after 2024.",
      timestamp: "09:05",
    },
  ],
  hr: [
    {
      id: "h1",
      from: "HR",
      to: "You",
      text: "Can you fill this form for me, we need your informations : https://docs.google.com/forms/d/e/1FAIpQLSc4WeAjPySrll_AB7rtjxr0v2dw_n0MU8UQ_HZpjQn8kCM0bA/viewform",
      timestamp: "10:30",
    },
    {
      id: "h2",
      from: "HR",
      to: "You",
      text: "Lunch and Learn moved to Conference Room B.",
      timestamp: "10:31",
    },
  ],
  unknown: [
    {
      id: "u1",
      from: "Unknown",
      to: "You",
      text: "The account exists. Only one. Find the right handle, then the weak key.",
      timestamp: "11:47",
    },
    {
      id: "u2",
      from: "Unknown",
      to: "You",
      text: "Some people still reuse old project names as passwords. Shadow team ring any bell?",
      timestamp: "11:49",
    },
  ],
};
