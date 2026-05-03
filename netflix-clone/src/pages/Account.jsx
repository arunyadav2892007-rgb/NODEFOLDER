import React, { useContext } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { GlobalContext } from '../context/GlobalContext';
import './Account.css';

const Account = () => {
  const { accountInfo, updateAccount } = useContext(GlobalContext);

  const handleCancelMembership = () => {
    const currentStatus = accountInfo?.status || 'Active';
    if (currentStatus === 'Active') {
      if (window.confirm('Are you sure you want to cancel your membership?')) {
        updateAccount({ status: 'Cancelled' });
      }
    } else {
      updateAccount({ status: 'Active' });
    }
  };

  const handleChangeEmail = (e) => {
    e.preventDefault();
    const newEmail = window.prompt('Enter new email:', accountInfo.email);
    if (newEmail && newEmail.trim() !== '') {
      updateAccount({ email: newEmail });
    }
  };

  const handleChangePhone = (e) => {
    e.preventDefault();
    const newPhone = window.prompt('Enter new phone number:', accountInfo.phone);
    if (newPhone && newPhone.trim() !== '') {
      updateAccount({ phone: newPhone });
    }
  };

  return (
    <div className="account-container">
      <div className="account-body">
        <h1>Account</h1>
        <div className="account-info">
          <div className="account-section">
            <div className="account-section-left">
              <h2>Membership & Billing</h2>
              <button className="cancel-btn" onClick={handleCancelMembership}>
                {(accountInfo?.status || 'Active') === 'Active' ? 'Cancel Membership' : 'Restart Membership'}
              </button>
            </div>
            <div className="account-section-right">
              <div className="account-row">
                <span>{accountInfo?.email || 'user@example.com'}</span>
                <a href="#" onClick={handleChangeEmail}>Change email</a>
              </div>
              <div className="account-row">
                <span className="text-muted">Password: ********</span>
                <a href="#">Change password</a>
              </div>
              <div className="account-row">
                <span>Phone: {accountInfo?.phone || '555-0198'}</span>
                <a href="#" onClick={handleChangePhone}>Change phone number</a>
              </div>
              <hr />
              <div className="account-row">
                <div>
                  <strong>Visa</strong> **** **** **** 1234
                </div>
                <a href="#">Manage payment info</a>
              </div>
              <div className="account-row">
                <span>Your next billing date is June 1, 2026.</span>
                <a href="#">Billing details</a>
              </div>
            </div>
          </div>
          
          <hr />
          
          <div className="account-section">
            <div className="account-section-left">
              <h2>Plan Details</h2>
            </div>
            <div className="account-section-right">
              <div className="account-row">
                <strong>{accountInfo?.plan || 'Premium'}</strong>
                <a href="#">Change plan</a>
              </div>
            </div>
          </div>
          
          <hr />
          
          <div className="account-section">
            <div className="account-section-left">
              <h2>Profile & Parental Controls</h2>
            </div>
            <div className="account-section-right">
              <div className="profile-row">
                <div className="profile-info">
                  <FaUserCircle className="profile-icon" />
                  <div>
                    <strong>KIDS</strong>
                    <div className="text-muted">All Maturity Ratings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
