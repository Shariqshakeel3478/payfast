import React, { useState } from "react";

export default function Form() {
    const [mobile, setMobile] = useState("");

    const merchant = {
        id: "MRC12345",
        name: "TechWorld Solutions",
        account: "ACC-987654321",
    };

    const handleSave = (e) => {
        e.preventDefault();
        console.log("Mobile number:", mobile);
        alert("Data saved successfully!");
    };

    const handleBack = () => {
        window.history.back();
    };

    const handleChange = (e) => {
        const value = e.target.value;
        if (/^\d*$/.test(value) && value.length <= 11) {
            setMobile(value);
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{
                backgroundImage:
                    'url("https://golootlo.pk/_next/static/media/counterbg.866e970c.webp")',
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="card shadow p-4" style={{ width: "400px", borderRadius: "10px" }}>
                {/* Logo */}
                <div className="text-center mb-4">
                    <img
                        src="https://golootlo.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo-tagline.80e6b781.png&w=3840&q=75"
                        alt="Company Logo"
                        className="img-fluid"
                        style={{ width: "150px" }}
                    />
                </div>

                {/* Merchant Info */}
                <div className="border rounded p-3 bg-light mb-4">
                    <h5 className="border-bottom pb-2 mb-3 text-secondary">
                        Merchant Details
                    </h5>
                    <div className="d-flex justify-content-between mb-2">
                        <span>Merchant ID:</span> <strong>{merchant.id}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                        <span>Merchant Name:</span> <strong>{merchant.name}</strong>
                    </div>
                    <div className="d-flex justify-content-between">
                        <span>Merchant Account:</span> <strong>{merchant.account}</strong>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSave}>
                    <div className="mb-3">
                        <label htmlFor="mobile" className="form-label fw-semibold">
                            Mobile Number
                        </label>
                        <input
                            type="tel"
                            id="mobile"
                            className="form-control"
                            placeholder="Enter 11-digit mobile number"
                            value={mobile}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="d-grid gap-2">
                        <button
                            type="submit"
                            className="btn btn-success"
                            disabled={mobile.length !== 11}
                        >
                            Save
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleBack}
                        >
                            Back
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
