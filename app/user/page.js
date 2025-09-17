'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Page() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch('https://www.melivecode.com/api/users')
            .then(res => res.json())
            .then(result => {
                console.log(result)
                setUsers(result)
            })
    }, [])

    const handleOnDelete = async (id) => {
        const res = await fetch("https://www.melivecode.com/api/users/delete", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id: id })
        })
        const result = await res.json()
        alert(result.message)
        window.location.reload()
    }

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>User List</h2>
                <Link href="/user/create" className="btn btn-primary">+ Create User</Link>
            </div>

            <div className="list-group">
                {users.map(user => (
                    <div key={user.id} className="list-group-item d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                            <img src={user.avatar} height={50} alt={user.username} className="rounded-circle me-3" />
                            <span>{user.username} {user.fname} {user.lname}</span>
                        </div>
                        <div>
                            <button onClick={() => handleOnDelete(user.id)} className="btn btn-danger btn-sm me-2">Delete</button>
                            <Link href={'/user/edit/' + user.id} className="btn btn-warning btn-sm">Edit</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
