export type UserRecord = {
	id: number;
	firstName: string;
	lastName: string;
	age: number;
};

export type CreateUserRecord = Omit<UserRecord, 'id'>;

let nextId = 4;

const users: UserRecord[] = [
	{ id: 1, firstName: 'Ada', lastName: 'Lovelace', age: 36 },
	{ id: 2, firstName: 'Alan', lastName: 'Turing', age: 41 },
	{ id: 3, firstName: 'Grace', lastName: 'Hopper', age: 85 }
];

export function listUsers(): UserRecord[] {
	return users.map((user) => ({ ...user }));
}

export function findUser(id: number): UserRecord | undefined {
	const user = users.find((u) => u.id === id);
	return user ? { ...user } : undefined;
}

export function createUser(input: CreateUserRecord): UserRecord {
	const user: UserRecord = {
		id: nextId++,
		...input
	};
	users.push(user);
	return { ...user };
}

export function updateUser(id: number, input: CreateUserRecord): UserRecord | undefined {
	const index = users.findIndex((u) => u.id === id);
	if (index === -1) {
		return undefined;
	}
	const updated: UserRecord = { id, ...input };
	users[index] = updated;
	return { ...updated };
}

export function deleteUser(id: number): boolean {
	const index = users.findIndex((u) => u.id === id);
	if (index === -1) {
		return false;
	}
	users.splice(index, 1);
	return true;
}

export function resetUsers(data: UserRecord[]): void {
	users.splice(0, users.length, ...data.map((user) => ({ ...user })));
	nextId = data.reduce((maxId, user) => Math.max(maxId, user.id), 0) + 1;
}

