'use client'
import React, { useState, useEffect } from 'react'
import Swal from 'sweetalert2'

export default function Page({ params }) {
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState({
        id: 0,
        fname: "",
        lname: "",
        username: "",
        email: "",
        avatar: ""
    })

    useEffect(() => {
        fetch('https://www.melivecode.com/api/users/' + params.id)
            .then(res => res.json())
            .then(result => {
                setUser(result.user)
            })
    }, [params.id])

    const handleOnSubmit = (event) => {
        event.preventDefault()
        setLoading(true)

        fetch('https://www.melivecode.com/api/users/update', {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user)
        })
            .then(res => res.json())
            .then(result => {
                if (result.status === 'ok') {
                    Swal.fire({
                        icon: 'success',
                        title: 'User Updated!',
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

    // 🔹 ฟังก์ชันกดยกเลิก
    const handleCancel = () => {
        Swal.fire({
            title: 'คุณแน่ใจไหม?',
            text: "การเปลี่ยนแปลงที่ยังไม่บันทึกจะหายไป",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, cancel it!',
            cancelButtonText: 'No, stay here'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = '/user'
            }
        })
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow">
                        <div className="card-header bg-warning text-dark">
                            <h4 className="mb-0">Edit User</h4>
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
                                        value={user.fname}
                                        onChange={(event) => setUser({ ...user, fname: event.target.value })}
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
                                        value={user.lname}
                                        onChange={(event) => setUser({ ...user, lname: event.target.value })}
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
                                        value={user.username}
                                        onChange={(event) => setUser({ ...user, username: event.target.value })}
                                        required
                                    />
                                </div>

                                {/* ปุ่ม Update + Cancel */}
                                <div className="row">
                                    <div className="col-6">
                                        <button
                                            type="submit"
                                            className="btn btn-warning w-100"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                    Updating...
                                                </>
                                            ) : (
                                                "Update User"
                                            )}
                                        </button>
                                    </div>
                                    <div className="col-6">
                                        <button
                                            type="button"
                                            className="btn btn-secondary w-100"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
