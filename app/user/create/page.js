'use client'
import React, { useState } from 'react'
import Swal from 'sweetalert2'

export default function Page() {
    const [loading, setLoading] = useState(false)

    const handleOnSubmit = (event) => {
        event.preventDefault()
        setLoading(true)

        const data = {
            "fname": event.target.fname.value,
            "lname": event.target.lname.value,
            "username": event.target.username.value,
            "password": "1234",
            "email": event.target.username.value,
            "avatar": "https://www.melivecode.com/users/cat.png"
        }

        fetch('https://www.melivecode.com/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(result => {
                if (result.status === 'ok') {
                    Swal.fire({
                        icon: 'success',
                        title: 'User Created!',
                        text: result.message,
                        showConfirmButton: false,
                        timer: 2000
                    }).then(() => {
                        window.location.href = '/user'
                    })
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Failed!',
                        text: result.message
                    })
                }
            })
            .catch(err => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error!',
                    text: err.message
                })
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">Create User</h4>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleOnSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="fname" className="form-label">First Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="fname"
                                        name="fname"
                                        placeholder="Enter first name"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="lname" className="form-label">Last Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="lname"
                                        name="lname"
                                        placeholder="Enter last name"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="username"
                                        name="username"
                                        placeholder="Enter username"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Saving...
                                        </>
                                    ) : (
                                        "Submit"
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
