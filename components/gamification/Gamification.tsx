"use client"
import React, { useEffect, useState } from 'react'
import { api } from "../../api/index"
import { User } from '@/api/user.api';
import { Users } from 'lucide-react';

const Gamification = () => {

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        const getUsers = async () => {
            console.log("useEffect triggered");
            try {
                const response = await api.user.getAllUsers();
                setUsers(response);
            } catch (error: any) {
                console.error("Error fetching all users", error)
                setError("Failed to fetch the leaderboard")
            } finally {
                console.log("executing finally")
                setLoading(false);
            }
        }

        getUsers();

    }, [])


    if (loading) {
        return <p className="text-center">Loading Leaderboard....</p>
    }
    if (error) return <p className="text-center text-red-500">{error}</p>;

    return (
        <div className="max-w-xl mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>
            <ul className="space-y-2">
                {users.map((user, index) => (
                    <li key={user.id} className="flex items-center justify-between p-3 bg-gray-100 rounded-lg shadow">
                        <span >{index + 1}. {user.firstName} {user.lastName}</span>
                        <span className="text-gray-600 text-sm">{user.email}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Gamification
