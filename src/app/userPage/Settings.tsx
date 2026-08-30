import { Box, Button } from "@mui/material";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import {
  ChangeEvent,
  useEffect,
  useState,
} from "react";

export interface ProfileData {
  memberNick: string;
  memberPhone: string;
  memberAddress: string;
  memberDesc: string;
  memberImage: string;
}

interface SettingsProps {
  profile: ProfileData;
  onProfileChange: (
    data: ProfileData
  ) => void;
}

export function Settings({
  profile,
  onProfileChange,
}: SettingsProps) {
  const [memberNick, setMemberNick] = useState(
    profile.memberNick
  );

  const [memberPhone, setMemberPhone] = useState(
    profile.memberPhone
  );

  const [memberAddress, setMemberAddress] =
    useState(profile.memberAddress);

  const [memberDesc, setMemberDesc] = useState(
    profile.memberDesc
  );

  const [memberImage, setMemberImage] =
    useState(profile.memberImage);

  useEffect(() => {
    setMemberNick(profile.memberNick);
    setMemberPhone(profile.memberPhone);
    setMemberAddress(profile.memberAddress);
    setMemberDesc(profile.memberDesc);
    setMemberImage(profile.memberImage);
  }, [profile]);

  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    const validTypes = [
      "image/jpg",
      "image/jpeg",
      "image/png",
    ];

    if (!validTypes.includes(file.type)) {
      e.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setMemberImage(imageUrl);
  };

  const handleSave = () => {
    onProfileChange({
      memberNick: memberNick.trim(),
      memberPhone: memberPhone.trim(),
      memberAddress: memberAddress.trim(),
      memberDesc: memberDesc.trim(),
      memberImage,
    });
  };

  return (
    <Box className="settings">
      <Box className="profile-image-section">
        <Box className="settings-avatar">
          {memberImage ? (
            <img
              src={memberImage}
              alt={
                memberNick || "Profile"
              }
            />
          ) : (
            <span>
              {memberNick
                .trim()
                .charAt(0)
                .toUpperCase() || "Z"}
            </span>
          )}
        </Box>

        <Box className="profile-image-info">
          <span className="field-title">
            PROFILE IMAGE
          </span>

          <p>
            JPG, JPEG, PNG formats only
          </p>

          <Button
            component="label"
            className="change-profile-button"
          >
            <CloudDownloadIcon />

            CHANGE PROFILE

            <input
              type="file"
              hidden
              accept=".jpg,.jpeg,.png"
              onChange={handleImageChange}
            />
          </Button>
        </Box>
      </Box>

      <Box className="form-row">
        <Box className="form-group full-width">
          <label>USERNAME</label>

          <input
            type="text"
            value={memberNick}
            placeholder="Enter your username"
            onChange={(e) =>
              setMemberNick(e.target.value)
            }
          />
        </Box>
      </Box>

      <Box className="form-row">
        <Box className="form-group">
          <label>PHONE NUMBER</label>

          <input
            type="text"
            value={memberPhone}
            placeholder="Enter your phone number"
            onChange={(e) =>
              setMemberPhone(e.target.value)
            }
          />
        </Box>

        <Box className="form-group">
          <label>ADDRESS</label>

          <input
            type="text"
            value={memberAddress}
            placeholder="Enter your address"
            onChange={(e) =>
              setMemberAddress(e.target.value)
            }
          />
        </Box>
      </Box>

      <Box className="form-row">
        <Box className="form-group full-width">
          <label>ABOUT YOU</label>

          <textarea
            value={memberDesc}
            placeholder="Tell us about yourself"
            onChange={(e) =>
              setMemberDesc(e.target.value)
            }
          />
        </Box>
      </Box>

      <Box className="save-box">
        <Button
          variant="contained"
          onClick={handleSave}
          className="save-button"
        >
          SAVE CHANGES
        </Button>
      </Box>
    </Box>
  );
}