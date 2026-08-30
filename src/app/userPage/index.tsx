import { Container } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Settings } from "./Settings";
import type { ProfileData } from "./Settings";

export default function UserPage() {
  const [profile, setProfile] = useState<ProfileData>({
    memberNick: "",
    memberPhone: "",
    memberAddress: "",
    memberDesc: "",
    memberImage: "",
  });

  const handleProfileChange = (
    data: ProfileData
  ) => {
    setProfile(data);
  };

  const firstLetter =
    profile.memberNick.trim().charAt(0).toUpperCase() ||
    "Z";

  return (
    <div className="user-page">
      <Container className="user-page-container">
        <div className="account-heading">
          <span>ZAYN ACCOUNT</span>

          <h1>MY ACCOUNT</h1>

          <p>
            Manage your profile, orders and preferences
          </p>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="sidebar-profile">
              <div className="sidebar-avatar">
                {profile.memberImage ? (
                  <img
                    src={profile.memberImage}
                    alt={
                      profile.memberNick ||
                      "Profile"
                    }
                  />
                ) : (
                  <span>{firstLetter}</span>
                )}
              </div>

              <h2>
                {profile.memberNick || "USERNAME"}
              </h2>

              <span className="sidebar-role">
                USER
              </span>

              <div className="sidebar-profile-info">
                <div className="sidebar-profile-field">
                  <span>PHONE NUMBER</span>

                  <p>
                    {profile.memberPhone ||
                      "No phone number"}
                  </p>
                </div>

                <div className="sidebar-profile-field">
                  <span>ADDRESS</span>

                  <p>
                    {profile.memberAddress ||
                      "No address"}
                  </p>
                </div>

                <div className="sidebar-profile-field">
                  <span>ABOUT YOU</span>

                  <p>
                    {profile.memberDesc ||
                      "No description"}
                  </p>
                </div>
              </div>
            </div>

            <nav className="sidebar-menu">
              <NavLink
                exact
                to="/member-page"
                className={({ isActive }) =>
                  `sidebar-menu-item ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <PersonOutlineOutlinedIcon />

                <span>Profile</span>
              </NavLink>

              <NavLink
                to="/orders"
                className="sidebar-menu-item"
              >
                <ShoppingBagOutlinedIcon />

                <span>My Orders</span>
              </NavLink>

              <NavLink
                to="/wishlist"
                className="sidebar-menu-item"
              >
                <FavoriteBorderOutlinedIcon />

                <span>Wishlist</span>
              </NavLink>

              <button
                type="button"
                className="sidebar-menu-item"
              >
                <SettingsOutlinedIcon />

                <span>Account Settings</span>
              </button>

              <button
                type="button"
                className="sidebar-menu-item"
              >
                <SecurityOutlinedIcon />

                <span>Privacy & Security</span>
              </button>

              <div className="sidebar-divider" />

              <button
                type="button"
                className="sidebar-menu-item logout-item"
              >
                <LogoutOutlinedIcon />

                <span>Sign Out</span>
              </button>
            </nav>
          </aside>

          <main className="account-main">
            <div className="account-summary">
              <NavLink
                to="/orders"
                className="summary-card"
              >
                <div className="summary-icon">
                  <ShoppingBagOutlinedIcon />
                </div>

                <div className="summary-content">
                  <span>MY ORDERS</span>

                  <strong>0</strong>

                  <p>
                    View your order history
                  </p>
                </div>

                <ChevronRightIcon className="summary-arrow" />
              </NavLink>

              <NavLink
                to="/wishlist"
                className="summary-card"
              >
                <div className="summary-icon">
                  <FavoriteBorderOutlinedIcon />
                </div>

                <div className="summary-content">
                  <span>WISHLIST</span>

                  <strong>0</strong>

                  <p>Items saved</p>
                </div>

                <ChevronRightIcon className="summary-arrow" />
              </NavLink>
            </div>

            <div className="personal-card">
              <div className="personal-header">
                <div>
                  <h2>
                    PERSONAL INFORMATION
                  </h2>

                  <span>ZAYN PROFILE</span>
                </div>

                <strong>ZAYN</strong>
              </div>

              <Settings
                profile={profile}
                onProfileChange={
                  handleProfileChange
                }
              />
            </div>
          </main>
        </div>
      </Container>
    </div>
  );
}