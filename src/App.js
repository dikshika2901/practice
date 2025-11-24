import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    whatsappNumber: '',
    email: '',
    fatherName: '',
    designation: '',
    state: '',
    district: '',
    tehsil: '',
    villageCity: '',
    pinCode: '',
    address: '',
    accountHolderName: '',
    bankName: '',
    branch: '',
    ifscCode: '',
    accountNumber: '',
    upiId: '',
    photo: null,
    selfie: null,
    kycVideo: null,
    passbook: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    // Add your form submission logic here
  };

  return (
    <div className="form-container">
      <h1>Add Partner</h1>
      <form onSubmit={handleSubmit}>
        <section className="personal-details">
          <h2>Personal Details</h2>
          <div className="upload-sections">
            <div className="upload-item">
              <div className="upload-icon">🟡</div>
              <label>Upload Your Photo</label>
              <input type="file" accept="image/*" name="photo" onChange={handleChange} />
            </div>
            <div className="upload-item">
              <div className="upload-icon">🟡</div>
              <label>Selfie with document*</label>
              <input type="file" accept="image/*" name="selfie" onChange={handleChange} />
            </div>
            <div className="upload-item">
              <div className="upload-icon">🟡</div>
              <label>KYC Video Verification</label>
              <input type="file" accept="video/*" name="kycVideo" onChange={handleChange} />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter name" />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Enter number" />
            </div>
            <div className="form-group">
              <label>Whatsapp Number</label>
              <input type="tel" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} placeholder="Enter number" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter Mail" />
            </div>
            <div className="form-group">
              <label>Father Name</label>
              <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} placeholder="Enter name" />
            </div>
            <div className="form-group">
              <label>Designation</label>
              <select name="designation" value={formData.designation} onChange={handleChange}>
                <option>--- Select Designation ---</option>
                <option>Manager</option>
                <option>Assistant</option>
                <option>Other</option>
              </select>
            </div>
          </div>
        </section>
        
        <section className="address-details">
          <h2>Address Details</h2>
          <div className="form-row">
            <div className="form-group">
              <label>State</label>
              <select name="state" value={formData.state} onChange={handleChange}>
                <option>--- Select State ---</option>
                <option>Maharashtra</option>
                <option>Gujarat</option>
                <option>Delhi</option>
              </select>
            </div>
            <div className="form-group">
              <label>District</label>
              <select name="district" value={formData.district} onChange={handleChange}>
                <option>--- Select District ---</option>
                <option>Mumbai</option>
                <option>Ahmedabad</option>
                <option>New Delhi india
                
                </option>
              </select>
            </div>
            <div className="form-group">
              <label>Tehsil</label>
              <select name="tehsil" value={formData.tehsil} onChange={handleChange}>
                <option>--- Select Tehsil ---</option>
                <option>Tehsil 1</option>
                <option>Tehsil 2</option>
                <option>Tehsil 3</option>
                
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Village / City</label>
              <select name="villageCity" value={formData.villageCity} onChange={handleChange}>
                <option>--- Select Village / City ---</option>
                <option>Pune</option>
                <option>Surat</option>
              </select>
            </div>
            <div className="form-group">
              <label>Pin Code</label>
              <input type="text" name="pinCode" value={formData.pinCode} onChange={handleChange} placeholder="--- Enter Pin-code ---" />
            </div>
          </div>
          
          <div className="form-group full-width">
            <label>Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Enter Address" />
          </div>
        </section>
        
        <section className="bank-details">
          <h2>Bank Details</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Account Holder Name</label>
              <input type="text" name="accountHolderName" value={formData.accountHolderName} onChange={handleChange} placeholder="Enter name" />
            </div>
            <div className="form-group">
              <label>Bank Name</label>
              <input type="text" name="bankName" value={formData.bankName} onChange={handleChange} placeholder="Enter name" />
            </div>
            <div className="form-group">
              <label>Branch</label>
              <input type="text" name="branch" value={formData.branch} onChange={handleChange} placeholder="Enter branch" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>IFSC Code</label>
              <input type="text" name="ifscCode" value={formData.ifscCode} onChange={handleChange} placeholder="Enter IFSC" />
            </div>
            <div className="form-group">
              <label>Account Number</label>
              <input type="text" name="accountNumber" value={formData.accountNumber} onChange={handleChange} placeholder="Enter number" />
            </div>
            <div className="form-group">
              <label>UPI ID</label>
              <input type="text" name="upiId" value={formData.upiId} onChange={handleChange} placeholder="Enter branch" />
            </div>
          </div>
          
          <div className="upload-passbook">
            <label>Upload Passbook PDF</label>
            <input type="file" accept=".pdf" name="passbook" onChange={handleChange} />
          </div>
        </section>
        
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;