import { addressesSeed, familySeed, ordersSeed, paymentsSeed, usersSeed } from "../data/mockData";

const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 180));

let users = [...usersSeed];
let orders = structuredClone(ordersSeed);
let payments = structuredClone(paymentsSeed);
let family = structuredClone(familySeed);
let addresses = structuredClone(addressesSeed);

export function getUsers(filters = {}) {
  const query = filters.query?.trim().toLowerCase();
  const status = filters.status;
  const prime = filters.prime;
  const result = users.filter((user) => {
    const matchesQuery =
      !query ||
      [user.name, user.email, user.phone, user.role, user.userType].some((value) =>
        value.toLowerCase().includes(query)
      );
    const matchesStatus = !status || status === "All Status" || user.status === status;
    const matchesPrime = !prime || prime === "All Status" || (prime === "Prime User" ? user.prime : !user.prime);
    return matchesQuery && matchesStatus && matchesPrime;
  });
  const order = { "2": 0, "3": 1, "4": 2, "1": 3, "5": 4, "6": 5 };
  return wait(result.sort((a, b) => order[a.id] - order[b.id]));
}

export function getUser(id) {
  return wait(users.find((user) => user.id === id) ?? users[0]);
}

export function createUser(payload) {
  const next = {
    id: String(Date.now()),
    initials: payload.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    name: payload.name,
    email: payload.email,
    phone: payload.phone || "+91 98765 43210",
    status: "Active",
    role: "Patient",
    userType: "Normal User",
    prime: false,
    joined: "2026-05-28",
    lastActive: "2026-05-28",
    dob: payload.dob || "5/15/1990",
    gender: payload.gender || "Female",
    bloodGroup: payload.bloodGroup || "O+",
    appointments: 0,
    totalOrders: 0,
    totalFamilyMembers: 0,
    totalSpent: 0,
    address: payload.address
  };
  users = [next, ...users];
  orders[next.id] = [];
  payments[next.id] = [];
  family[next.id] = [];
  addresses[next.id] = structuredClone(addressesSeed["1"]);
  return wait(next);
}

export function updateUserStatus(id, status) {
  users = users.map((user) => (user.id === id ? { ...user, status } : user));
  return getUser(id);
}

export function getOrders(userId) {
  return wait(orders[userId] ?? ordersSeed["1"]);
}

export function getPayments(userId) {
  return wait(payments[userId] ?? paymentsSeed["1"]);
}

export function getFamilyMembers(userId) {
  return wait(family[userId] ?? familySeed["1"]);
}

export function getAddresses(userId) {
  return wait(addresses[userId] ?? addressesSeed["1"]);
}

export function deleteOrder(userId, orderId) {
  orders[userId] = (orders[userId] ?? []).filter((order) => order.id !== orderId);
  return wait(orders[userId]);
}

export function addFamilyMember(userId, member) {
  const next = {
    id: `family-${Date.now()}`,
    initials: member.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    name: member.name,
    relation: member.relation || "Son",
    phone: member.phone || "+1 (555) 111-1112",
    dob: member.dob || "3/20/1988"
  };
  family[userId] = [next, ...(family[userId] ?? [])];
  return wait(next);
}
