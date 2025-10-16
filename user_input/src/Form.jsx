import React, { useState } from 'react';
import './form.css';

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
        // Sirf numbers allow karo
        if (/^\d*$/.test(value)) {
            // aur 11 se zyada digits na hon
            if (value.length <= 11) {
                setMobile(value);
            }
        }
    };

    return (
        <div className="form-container">
            <div className="logo-container">
                <img
                    src="https://golootlo.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo-tagline.80e6b781.png&w=3840&q=75"
                    alt="Company Logo"
                    className="form-logo"
                />
            </div>

            {/* 👇 Merchant Info */}
            <div className="merchant-box">
                <h3>Merchant Details</h3>
                <div className="info-row">
                    <span>Merchant ID:</span> <strong>{merchant.id}</strong>
                </div>
                <div className="info-row">
                    <span>Merchant Name:</span> <strong>{merchant.name}</strong>
                </div>
                <div className="info-row">
                    <span>Merchant Account:</span> <strong>{merchant.account}</strong>
                </div>
            </div>

            {/* 👇 Form */}
            <form onSubmit={handleSave}>
                <label htmlFor="mobile">Mobile Number</label>
                <input
                    type="tel"
                    id="mobile"
                    placeholder="Enter 11-digit mobile number"
                    value={mobile}
                    onChange={handleChange}
                    required
                />

                <div className="button-group">
                    <button
                        type="submit"
                        className="save-btn"
                        disabled={mobile.length !== 11}
                    >
                        Save
                    </button>
                    <button type="button" className="back-btn" onClick={handleBack}>
                        Back
                    </button>
                </div>
            </form>
        </div>
    );
}
