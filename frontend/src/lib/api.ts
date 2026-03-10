import axios from 'axios';

/**
 * Base URL is configurable via NEXT_PUBLIC_API_BASE_URL so the frontend can target any backend environment.
 */
const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

/**
 * Shared Axios instance keeps interceptors and headers consistent across requests.
 */
export const api = axios.create({
	baseURL
});

export type User = {
	id: number;
	firstName: string;
	lastName: string;
	age: number;
};

export type CreateUserInput = Omit<User, 'id'>;

/**
 * fetchUsers retrieves all users ordered by ID; used on initial load and refreshes.
 */
export async function fetchUsers(): Promise<User[]> {
	const { data } = await api.get<User[]>('/users');
	return data;
}

/**
 * createUser posts a new record and returns the created payload.
 */
export async function createUser(input: CreateUserInput): Promise<User> {
	const { data } = await api.post<User>('/users', input);
	return data;
}

/**
 * updateUser performs a full record overwrite, mirroring the backend PUT handler.
 */
export async function updateUser(id: number, input: CreateUserInput): Promise<User> {
	const { data } = await api.put<User>(`/users/${id}`, input);
	return data;
}

/**
 * deleteUser removes a record and relies on the 204 response for success check.
 */
export async function deleteUser(id: number): Promise<void> {
	await api.delete(`/users/${id}`);
}


