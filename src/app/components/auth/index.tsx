import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Fade from "@material-ui/core/Fade";
import { Fab, Stack, TextField } from "@mui/material";
import styled from "styled-components";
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

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  paper: {
    backgroundColor: theme.palette.background.paper,
    border: "2px solid #000",
    boxShadow: theme.shadows[5],
    padding: theme.spacing(2, 2, 2),
  },
}));

const ModalImg = styled.img`
  width: 62%;
  height: 100%;
  border-radius: 10px;
  background: #000;
  margin-top: 9px;
  margin-left: 10px;
`;

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal({
  signupOpen,
  loginOpen,
  handleSignupClose,
  handleLoginClose,
}: AuthenticationModalProps) {
  const classes = useStyles();

  const { setAuthMember } = useGlobals();

  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");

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
      handleSignupRequest().then();
    }

    if (loginOpen) {
      handleLoginRequest().then();
    }
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memberNick !== "" &&
        memberPhone !== "" &&
        memberPassword !== "";

      if (!isFulfill) {
        throw new Error(Messages.error3);
      }

      const signupInput: MemberInput = {
        memberNick,
        memberPhone,
        memberPassword,
      };

      const memberService = new MemberService();

      const result = await memberService.signup(
        signupInput
      );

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
        memberNick !== "" &&
        memberPassword !== "";

      if (!isFulfill) {
        throw new Error(Messages.error3);
      }

      const loginInput: LoginInput = {
        memberNick,
        memberPassword,
      };

      const memberService = new MemberService();

      const result = await memberService.login(
        loginInput
      );

      setAuthMember(result);

      resetForm();
      handleLoginClose();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      <Modal
        aria-labelledby="signup-modal-title"
        aria-describedby="signup-modal-description"
        className={classes.modal}
        open={signupOpen}
        onClose={handleSignupCloseModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={signupOpen}>
          <Stack
            className={classes.paper}
            direction="row"
            sx={{
              width: "800px",
            }}
          >
            <ModalImg
              src="/img/auth.webp"
              alt="ZAYN authentication"
            />

            <Stack
              sx={{
                marginLeft: "69px",
                alignItems: "center",
              }}
            >
              <h2>CREATE ACCOUNT</h2>

              <TextField
                sx={{
                  marginTop: "7px",
                }}
                label="USERNAME"
                variant="outlined"
                value={memberNick}
                onChange={handleUsername}
              />

              <TextField
                sx={{
                  my: "17px",
                }}
                label="PHONE NUMBER"
                variant="outlined"
                value={memberPhone}
                onChange={handlePhone}
              />

              <TextField
                label="PASSWORD"
                variant="outlined"
                type="password"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />

              <Fab
                sx={{
                  marginTop: "30px",
                  width: "120px",
                }}
                variant="extended"
                color="primary"
                onClick={handleSignupRequest}
              >
                <LoginIcon sx={{ mr: 1 }} />
                SIGN UP
              </Fab>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      <Modal
        aria-labelledby="login-modal-title"
        aria-describedby="login-modal-description"
        className={classes.modal}
        open={loginOpen}
        onClose={handleLoginCloseModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={loginOpen}>
          <Stack
            className={classes.paper}
            direction="row"
            sx={{
              width: "700px",
            }}
          >
            <ModalImg
              src="/img/auth.webp"
              alt="ZAYN authentication"
            />

            <Stack
              sx={{
                marginLeft: "65px",
                marginTop: "25px",
                alignItems: "center",
              }}
            >
              <h2>WELCOME BACK</h2>

              <TextField
                label="USERNAME"
                variant="outlined"
                sx={{
                  my: "10px",
                }}
                value={memberNick}
                onChange={handleUsername}
              />

              <TextField
                label="PASSWORD"
                variant="outlined"
                type="password"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />

              <Fab
                sx={{
                  marginTop: "27px",
                  width: "120px",
                }}
                variant="extended"
                color="primary"
                onClick={handleLoginRequest}
              >
                <LoginIcon sx={{ mr: 1 }} />
                LOGIN
              </Fab>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
