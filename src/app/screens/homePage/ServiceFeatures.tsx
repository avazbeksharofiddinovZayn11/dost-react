import { Box, Container } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

export default function Statistics() {
  return (
    <div className="static-frame">
      <Container>
        <Box className="static-info">
          <Box className="static-box">
            <LocalShippingOutlinedIcon className="static-icon" />
            <Box>
              <Box className="static-title">FAST DELIVERY</Box>
              <Box className="static-text">Quick & safe delivery</Box>
            </Box>
          </Box>

          <Box className="static-box">
            <AssignmentReturnOutlinedIcon className="static-icon" />
            <Box>
              <Box className="static-title">EASY RETURNS</Box>
              <Box className="static-text">Within 15 days</Box>
            </Box>
          </Box>

          <Box className="static-box">
            <VerifiedOutlinedIcon className="static-icon" />
            <Box>
              <Box className="static-title">QUALITY ASSURED</Box>
              <Box className="static-text">Best fashion, best quality</Box>
            </Box>
          </Box>

          <Box className="static-box">
            <LockOutlinedIcon className="static-icon" />
            <Box>
              <Box className="static-title">SECURE PAYMENT</Box>
              <Box className="static-text">100% secure checkout</Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </div>
  );
}
