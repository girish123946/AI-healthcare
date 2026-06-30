import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Grid,
  Typography,
  TextField,
  MenuItem,
  Button,
  Paper,
} from "@mui/material";

import "./AdditionalInformation.scss";

function AdditionalInformation() {
  const navigate = useNavigate();

  const initialState = {
    maritalStatus: "",
    occupation: "",
    annualIncome: "",
    emergencyContactName: "",
    emergencyContactNumber: "",
    relationship: "",
    address: "",
    city: "",
    pincode: "",
    nationality: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  const maritalStatus = [
    "Single",
    "Married",
    "Divorced",
    "Widowed",
  ];

  const relationships = [
    "Father",
    "Mother",
    "Brother",
    "Sister",
    "Spouse",
    "Friend",
    "Other",
  ];

  const nationalities = [
    "Indian",
    "American",
    "Canadian",
    "Australian",
    "Other",
  ];

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });

    setErrors({
      ...errors,
      [field]: "",
    });
  };

  const validate = () => {
    let temp = {};

    if (!formData.maritalStatus)
      temp.maritalStatus = "Select marital status";

    if (!formData.occupation)
      temp.occupation = "Enter occupation";

    if (!formData.emergencyContactName)
      temp.emergencyContactName = "Enter emergency contact name";

    if (!formData.emergencyContactNumber)
      temp.emergencyContactNumber = "Enter emergency contact number";

    if (!formData.relationship)
      temp.relationship = "Select relationship";

    if (!formData.address)
      temp.address = "Enter address";

    if (!formData.city)
      temp.city = "Enter city";

    if (!formData.pincode)
      temp.pincode = "Enter pincode";

    if (!formData.nationality)
      temp.nationality = "Select nationality";

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      setFormData(initialState);
      navigate("/medical-history");
    }
  };

  return (
    <div className="additional-information">

      <Typography variant="h4" fontWeight="bold" mb={1}>
        Additional Information
      </Typography>

      <Typography color="gray" mb={4}>
        Provide additional personal information.
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} md={6}>
          <TextField
            select
            fullWidth
            label="Marital Status *"
            value={formData.maritalStatus}
            onChange={(e) =>
              handleChange("maritalStatus", e.target.value)
            }
            error={!!errors.maritalStatus}
            helperText={errors.maritalStatus}
          >
            {maritalStatus.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Occupation *"
            value={formData.occupation}
            onChange={(e) =>
              handleChange("occupation", e.target.value)
            }
            error={!!errors.occupation}
            helperText={errors.occupation}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Annual Income"
            value={formData.annualIncome}
            onChange={(e) =>
              handleChange("annualIncome", e.target.value)
            }
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Emergency Contact Name *"
            value={formData.emergencyContactName}
            onChange={(e) =>
              handleChange(
                "emergencyContactName",
                e.target.value
              )
            }
            error={!!errors.emergencyContactName}
            helperText={errors.emergencyContactName}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Emergency Contact Number *"
            value={formData.emergencyContactNumber}
            onChange={(e) =>
              handleChange(
                "emergencyContactNumber",
                e.target.value
              )
            }
            error={!!errors.emergencyContactNumber}
            helperText={errors.emergencyContactNumber}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            select
            fullWidth
            label="Relationship *"
            value={formData.relationship}
            onChange={(e) =>
              handleChange("relationship", e.target.value)
            }
            error={!!errors.relationship}
            helperText={errors.relationship}
          >
            {relationships.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Address *"
            value={formData.address}
            onChange={(e) =>
              handleChange("address", e.target.value)
            }
            error={!!errors.address}
            helperText={errors.address}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="City *"
            value={formData.city}
            onChange={(e) =>
              handleChange("city", e.target.value)
            }
            error={!!errors.city}
            helperText={errors.city}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Pincode *"
            value={formData.pincode}
            onChange={(e) =>
              handleChange("pincode", e.target.value)
            }
            error={!!errors.pincode}
            helperText={errors.pincode}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            select
            fullWidth
            label="Nationality *"
            value={formData.nationality}
            onChange={(e) =>
              handleChange("nationality", e.target.value)
            }
            error={!!errors.nationality}
            helperText={errors.nationality}
          >
            {nationalities.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

      </Grid>

      <Paper
        sx={{
          mt: 3,
          p: 2,
          color: "red",
        }}
      >
        * All mandatory fields must be completed.
      </Paper>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "30px",
        }}
      >
        <Button
          variant="contained"
          sx={{
            background: "#0F8C7A",
            textTransform: "none",
            width: 220,
          }}
          onClick={handleNext}
        >
          Continue to Medical History
        </Button>
      </div>

    </div>
  );
}

export default AdditionalInformation;