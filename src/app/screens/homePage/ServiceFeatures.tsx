import { Box, Container, Stack } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

export default function Statistics() {
  return (
    <div className="static-frame">
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <LocalShippingOutlinedIcon className="static-icon" />

            <Box>
              <Box className="static-num">FAST DELIVERY</Box>
              <Box className="static-txt">Quick & safe delivery</Box>
            </Box>
          </Stack>
          

          <Stack className="static-box">
            <AssignmentReturnOutlinedIcon className="static-icon" />

            <Box>
              <Box className="static-num">EASY RETURNS</Box>
              <Box className="static-txt">Within 15 days</Box>
            </Box>
          </Stack>

          <Stack className="static-box">
            <VerifiedOutlinedIcon className="static-icon" />

            <Box>
              <Box className="static-num">QUALITY ASSURED</Box>
              <Box className="static-txt">Best fashion, best quality</Box>
            </Box>
          </Stack>

          <Stack className="static-box">
            <LockOutlinedIcon className="static-icon" />

            <Box>
              <Box className="static-num">SECURE PAYMENT</Box>
              <Box className="static-txt">100% secure checkout</Box>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
