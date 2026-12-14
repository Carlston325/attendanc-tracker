const members = [
  {
    id: 0,
    firstName: "Member1",
    lastName: "Doe",
    email: "member1.doe@example.com",
    phone: "123-456-7890",
    memberNumber: "M001",
    joinedDate: new Date("2023-01-01"),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 1,
    firstName: "Member2",
    lastName: "Doe",
    email: "member2.doe@example.com",
    phone: "123-456-7890",
    memberNumber: "M002",
    joinedDate: new Date("2023-02-01"),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    firstName: "Member3",
    lastName: "Doe",
    email: "member3.doe@example.com",
    phone: "123-456-7890",
    memberNumber: "M003",
    joinedDate: new Date("2023-03-01"),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const users = [
  {
    id: 0,
    firstName: "User1",
    lastName: "Doe",
    email: "user1.doe@example.com",
    password: "password123hased",
    phone: "123-456-7890",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 1,
    firstName: "User2",
    lastName: "Doe",
    email: "user2.doe@example.com",
    password: "password123hased",
    phone: "123-456-7890",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    firstName: "User3",
    lastName: "Doe",
    email: "user3.doe@example.com",
    password: "password123hased",
    phone: "123-456-7890",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const attendanceSessions = [
  {
    id: 0,
    name: "Session 1",
    date: new Date("2023-01-01"),
    startTime: "09:00",
    endTime: "10:00",
  },
  {
    id: 1,
    name: "Session 2",
    date: new Date("2023-02-01"),
    startTime: "14:00",
    endTime: "15:00",
  },
];

const attendanceRecords = [
  {
    id: 0,
    memberId: 0,
    date: new Date("2023-01-01"),
    status: "present",
  },
  {
    id: 1,
    memberId: 1,
    date: new Date("2023-02-01"),
    status: "absent",
  },
  {
    id: 2,
    memberId: 2,
    date: new Date("2023-03-01"),
    status: "late",
  },
];
