import { Box } from "@mui/material";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";

export function Settings() {
  return (
    <Box className="settings">
      <Box className="profile-image-section">
        <Box className="settings-avatar">
          <span>Z</span>
        </Box>

        <Box className="profile-image-info">
          <span className="field-title">
            PROFILE IMAGE
          </span>

          <p>
            JPG, JPEG, PNG formats only
          </p>

          <button
            type="button"
            className="change-profile-button"
          >
            <CloudDownloadIcon />
            CHANGE PROFILE
          </button>
        </Box>
      </Box>

      <Box className="form-row">
        <Box className="form-group full-width">
          <label>USERNAME</label>

          <input
            type="text"
            value=""
            placeholder="Enter your username"
            readOnly
          />
        </Box>
      </Box>

      <Box className="form-row">
        <Box className="form-group">
          <label>PHONE NUMBER</label>

          <input
            type="text"
            value=""
            placeholder="Enter your phone number"
            readOnly
          />
        </Box>

        <Box className="form-group">
          <label>ADDRESS</label>

          <input
            type="text"
            value=""
            placeholder="Enter your address"
            readOnly
          />
        </Box>
      </Box>

      <Box className="form-row">
        <Box className="form-group full-width">
          <label>ABOUT YOU</label>

          <textarea
            value=""
            placeholder="Tell us about yourself"
            readOnly
          />
        </Box>
      </Box>

      <Box className="save-box">
        <button
          type="button"
          className="save-button"
        >
          SAVE CHANGES
        </button>
      </Box>
    </Box>
  );
}