import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Grid,
  TextField,
  MenuItem,
  Button,
  Typography,
  Paper,
} from "@mui/material";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { genders } from "../../data/genders";
import { bloodGroups } from "../../data/bloodGroups";
import { states } from "../../data/states";

import "./PersonalInformation.scss";

function PersonalInformation() {
  const navigate = useNavigate();

  const initialState = {
    fullName: "",
    dob: null,
    phone: "+91 9876543210",
    email: "",
    gender: "",
    bloodGroup: "",
    state: "",
    city: "",
  };

  const [formData, setFormData] = useState(initialState);

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName =
        "Please enter your full name!";
    }

    if (!formData.dob) {
      newErrors.dob =
        "Please select your date of birth!";
    }

    if (!formData.gender) {
      newErrors.gender =
        "Please select your gender!";
    }

    if (!formData.bloodGroup) {
      newErrors.bloodGroup =
        "Please select your blood group!";
    }

    if (!formData.state) {
      newErrors.state =
        "Please select your state!";
    }

    if (!formData.city.trim()) {
      newErrors.city =
        "Please select your current city!";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setFormData(initialState);

      setErrors({});

      navigate("/additional-info");
    }
  };

  const isFormValid =
    formData.fullName &&
    formData.dob &&
    formData.gender &&
    formData.bloodGroup &&
    formData.state &&
    formData.city;

  return (
    <div className="personal-information">
      <Typography className="page-title">
        Personal Information
      </Typography>

      <Typography className="page-subtitle">
        Add your basic information to complete your
        profile and personalize your healthcare
        journey.
      </Typography>

      <LocalizationProvider
        dateAdapter={AdapterDayjs}
      >
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Full Name *"
              value={formData.fullName}
              onChange={(e) =>
                handleChange(
                  "fullName",
                  e.target.value
                )
              }
              error={!!errors.fullName}
              helperText={errors.fullName}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <DatePicker
              label="Date Of Birth *"
              value={formData.dob}
              onChange={(value) =>
                handleChange("dob", value)
              }
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: !!errors.dob,
                  helperText: errors.dob,
                },
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              disabled
              label="Phone Number"
              value={formData.phone}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Email Address"
              value={formData.email}
              onChange={(e) =>
                handleChange(
                  "email",
                  e.target.value
                )
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Gender *"
              value={formData.gender}
              onChange={(e) =>
                handleChange(
                  "gender",
                  e.target.value
                )
              }
              error={!!errors.gender}
              helperText={errors.gender}
            >
              {genders.map((gender) => (
                <MenuItem
                  key={gender}
                  value={gender}
                >
                  {gender}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Blood Group *"
              value={formData.bloodGroup}
              onChange={(e) =>
                handleChange(
                  "bloodGroup",
                  e.target.value
                )
              }
              error={!!errors.bloodGroup}
              helperText={errors.bloodGroup}
            >
              {bloodGroups.map((group) => (
                <MenuItem
                  key={group}
                  value={group}
                >
                  {group}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="State *"
              value={formData.state}
              onChange={(e) =>
                handleChange(
                  "state",
                  e.target.value
                )
              }
              error={!!errors.state}
              helperText={errors.state}
            >
              {states.map((state) => (
                <MenuItem
                  key={state}
                  value={state}
                >
                  {state}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Current City *"
              value={formData.city}
              onChange={(e) =>
                handleChange(
                  "city",
                  e.target.value
                )
              }
              error={!!errors.city}
              helperText={errors.city}
            />
          </Grid>
        </Grid>
      </LocalizationProvider>

      <Paper className="required-box">
        * These fields are required
      </Paper>

      <div className="button-container">
        <Button
          variant="contained"
          disabled={!isFormValid}
          onClick={handleSubmit}
        >
          Add Additional Information
        </Button>
      </div>
    </div>
  );
}

export default PersonalInformation;