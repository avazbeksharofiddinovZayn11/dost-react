import React, { useState } from "react";
import {
  Backdrop,
  Box,
  Button,
  Fade,
  Modal,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import { T } from "../../../libs/types/common";
import { Messages } from "../../../libs/config";
import {
  LoginInput,
  MemberInput,
} from "../../../libs/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../libs/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

const inputSx = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#f7f5f0",
    "& fieldset": {
      borderColor: "#cfcac2",
    },
    "&:hover fieldset": {
      borderColor: "#3b2929",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#3b2929",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#8a8178",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#3b2929",
  },
  "& input": {
    color: "#2b2020",
    backgroundColor: "#f7f5f0",
  },
  "& input:-webkit-autofill": {
    WebkitBoxShadow: "0 0 0 100px #f7f5f0 inset",
    WebkitTextFillColor: "#2b2020",
    caretColor: "#2b2020",
  },
  "& input:-webkit-autofill:hover": {
    WebkitBoxShadow: "0 0 0 100px #f7f5f0 inset",
    WebkitTextFillColor: "#2b2020",
  },
  "& input:-webkit-autofill:focus": {
    WebkitBoxShadow: "0 0 0 100px #f7f5f0 inset",
    WebkitTextFillColor: "#2b2020",
  },
};

const buttonSx = {
  width: "125px",
  height: "48px",
  borderRadius: "3px",
  backgroundColor: "#3b2929",
  color: "#ffffff",
  fontSize: "13px",
  fontWeight: 600,
  letterSpacing: "1.5px",
  boxShadow: "none",
  "&:hover": {
    backgroundColor: "#241818",
    boxShadow: "none",
  },
};

export default function AuthenticationModal({
  signupOpen,
  loginOpen,
  handleSignupClose,
  handleLoginClose,
}: AuthenticationModalProps) {
  const { setAuthMember } = useGlobals();

  const [memberNick, setMemberNick] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberPassword, setMemberPassword] = useState("");

  const resetForm = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handleUsername = (e: T) => {
    setMemberNick(e.target.value);
  };

  const handlePhone = (e: T) => {
    setMemberPhone(e.target.value);
  };

  const handlePassword = (e: T) => {
    setMemberPassword(e.target.value);
  };

  const handleSignupCloseModal = () => {
    resetForm();
    handleSignupClose();
  };

  const handleLoginCloseModal = () => {
    resetForm();
    handleLoginClose();
  };

  const handlePasswordKeyDown = (e: T) => {
    if (e.key !== "Enter") return;

    if (signupOpen) {
      handleSignupRequest();
    }

    if (loginOpen) {
      handleLoginRequest();
    }
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memberNick.trim() !== "" &&
        memberPhone.trim() !== "" &&
        memberPassword.trim() !== "";

      if (!isFulfill) {
        throw new Error(Messages.error3);
      }

      const signupInput: MemberInput = {
        memberNick: memberNick.trim(),
        memberPhone: memberPhone.trim(),
        memberPassword,
      };

      const memberService = new MemberService();
      const result = await memberService.signup(signupInput);

      setAuthMember(result);
      resetForm();
      handleSignupClose();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill =
        memberNick.trim() !== "" &&
        memberPassword.trim() !== "";

      if (!isFulfill) {
        throw new Error(Messages.error3);
      }

      const loginInput: LoginInput = {
        memberNick: memberNick.trim(),
        memberPassword,
      };

      const memberService = new MemberService();
      const result = await memberService.login(loginInput);

      setAuthMember(result);
      resetForm();
      handleLoginClose();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <>
      <Modal
        open={signupOpen}
        onClose={handleSignupCloseModal}
        closeAfterTransition
        slots={{
          backdrop: Backdrop,
        }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Fade in={signupOpen}>
          <Box
            sx={{
              width: "800px",
              maxWidth: "100%",
              backgroundColor: "#ffffff",
              border: "1px solid #cfcac2",
              outline: "none",
              boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
            }}
          >
            <Stack
              direction="row"
              sx={{
                minHeight: "470px",
              }}
            >
              <Box
                sx={{
                  width: "50%",
                  minHeight: "470px",
                  backgroundImage: "url('/img/auth.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#dedad2",
                }}
              />

              <Stack
                sx={{
                  width: "50%",
                  px: 6,
                  py: 5,
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "28px",
                    fontWeight: 700,
                    lineHeight: 1.15,
                    letterSpacing: "1px",
                    color: "#2b2020",
                    mb: 4,
                  }}
                >
                  CREATE
                  <br />
                  ACCOUNT
                </Typography>

                <TextField
                  label="USERNAME"
                  variant="outlined"
                  value={memberNick}
                  onChange={handleUsername}
                  sx={inputSx}
                />

                <TextField
                  label="PHONE NUMBER"
                  variant="outlined"
                  value={memberPhone}
                  onChange={handlePhone}
                  sx={{
                    ...inputSx,
                    my: 2,
                  }}
                />

                <TextField
                  label="PASSWORD"
                  variant="outlined"
                  type="password"
                  value={memberPassword}
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                  sx={inputSx}
                />

                <Button
                  variant="contained"
                  onClick={handleSignupRequest}
                  startIcon={<LoginIcon />}
                  sx={{
                    ...buttonSx,
                    mt: 3,
                  }}
                >
                  SIGN UP
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Fade>
      </Modal>

      <Modal
        open={loginOpen}
        onClose={handleLoginCloseModal}
        closeAfterTransition
        slots={{
          backdrop: Backdrop,
        }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Fade in={loginOpen}>
          <Box
            sx={{
              width: "800px",
              maxWidth: "100%",
              backgroundColor: "#ffffff",
              border: "1px solid #cfcac2",
              outline: "none",
              boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
            }}
          >
            <Stack
              direction="row"
              sx={{
                minHeight: "470px",
              }}
            >
              <Box
                sx={{
                  width: "50%",
                  minHeight: "470px",
                  backgroundImage: "url('/img/auth.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#dedad2",
                }}
              />

              <Stack
                sx={{
                  width: "50%",
                  px: 6,
                  py: 5,
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "28px",
                    fontWeight: 700,
                    lineHeight: 1.15,
                    letterSpacing: "1px",
                    color: "#2b2020",
                    mb: 4,
                  }}
                >
                  WELCOME
                  <br />
                  BACK
                </Typography>

                <TextField
                  label="USERNAME"
                  variant="outlined"
                  value={memberNick}
                  onChange={handleUsername}
                  sx={{
                    ...inputSx,
                    mb: 2,
                  }}
                />

                <TextField
                  label="PASSWORD"
                  variant="outlined"
                  type="password"
                  value={memberPassword}
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                  sx={inputSx}
                />

                <Button
                  variant="contained"
                  onClick={handleLoginRequest}
                  startIcon={<LoginIcon />}
                  sx={{
                    ...buttonSx,
                    mt: 3,
                  }}
                >
                  LOGIN
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Fade>
      </Modal>
    </>
  );
}
