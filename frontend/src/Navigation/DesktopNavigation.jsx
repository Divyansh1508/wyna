import "./Desktop.css";
import React, { useContext, useEffect, useState } from "react";
import {
  AiOutlineHeart,
  AiOutlineShoppingCart,
  AiFillCloseCircle,
} from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { FiLogOut } from "react-icons/fi";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Slide,
  Tooltip,
  Typography,
} from "@mui/material";
import { ContextFunction } from "../Context/Context";
import { toast } from "react-toastify";
import {
  getCart,
  getWishList,
  handleLogOut,
  handleClickOpen,
  handleClose,
  Transition,
} from "../Constants/Constant";

const DesktopNavigation = () => {
  const { cart, setCart, wishlistData, setWishlistData } =
    useContext(ContextFunction);
  const [openAlert, setOpenAlert] = useState(false);
  const navigate = useNavigate();
  let authToken = localStorage.getItem("Authorization");
  let setProceed = authToken !== null ? true : false;
  useEffect(() => {
    getCart(setProceed, setCart, authToken);
    getWishList(setProceed, setWishlistData, authToken);
  }, []);

  return (
    <>
      <nav className="nav">
        <div className="logo">
          <Link to="/">
            <span className="logo-text">WYNA</span>
          </Link>
          <p className="logo-subtitle">Authentic Sarees</p>
        </div>
        <div className="nav-items">
          <ul className="nav-items">
            <li className="nav-links">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link-active" : ""
                }
              >
                <span className="nav-icon-span">Home</span>
              </NavLink>
            </li>
            <li className="nav-links">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link-active" : ""
                }
              >
                <span className="nav-icon-span">Collections</span>
              </NavLink>
            </li>
            <li className="nav-links">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link-active" : ""
                }
              >
                <span className="nav-icon-span">About</span>
              </NavLink>
            </li>

            <li className="nav-links">
              <Tooltip title="Cart">
                <NavLink to="/cart" className="nav-icon-link">
                  <Badge
                    badgeContent={setProceed ? cart.length : 0}
                    className="nav-badge"
                  >
                    <AiOutlineShoppingCart className="nav-icon" />
                  </Badge>
                </NavLink>
              </Tooltip>
            </li>
            <li className="nav-links">
              <Tooltip title="Wishlist">
                <NavLink to="/wishlist" className="nav-icon-link">
                  <Badge
                    badgeContent={setProceed ? wishlistData.length : 0}
                    className="nav-badge"
                  >
                    <AiOutlineHeart className="nav-icon" />
                  </Badge>
                </NavLink>
              </Tooltip>
            </li>

            {setProceed ? (
              <>
                <li className="nav-links">
                  <Tooltip title="Profile">
                    <NavLink to="/update" className="nav-icon-link">
                      <CgProfile className="nav-icon" />
                    </NavLink>
                  </Tooltip>
                </li>
                <li className="nav-links">
                  <Button
                    variant="text"
                    className="nav-logout-btn"
                    onClick={() => handleClickOpen(setOpenAlert)}
                    endIcon={<FiLogOut />}
                  >
                    Logout
                  </Button>
                </li>
              </>
            ) : (
              <li className="nav-links">
                <Button
                  variant="contained"
                  className="nav-login-btn"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
              </li>
            )}
          </ul>
        </div>
      </nav>
      <Dialog
        open={openAlert}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => handleClose(setOpenAlert)}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogContent
          sx={{
            width: { xs: 280, md: 350, xl: 400 },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Typography variant="h6">Do You Want To Logout?</Typography>
        </DialogContent>
        <DialogActions sx={{ display: "flex", justifyContent: "space-evenly" }}>
          <Link to="/">
            <Button
              variant="contained"
              endIcon={<FiLogOut />}
              color="primary"
              onClick={() =>
                handleLogOut(setProceed, toast, navigate, setOpenAlert)
              }
            >
              Logout
            </Button>
          </Link>
          <Button
            variant="contained"
            color="error"
            endIcon={<AiFillCloseCircle />}
            onClick={() => handleClose(setOpenAlert)}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DesktopNavigation;
