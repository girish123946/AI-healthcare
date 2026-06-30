import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Grid,
  Typography,
  Button,
  Paper,
} from "@mui/material";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import FormInput from "../../components/FormInput/FormInput";
import FormSelect from "../../components/FormSelect/FormSelect";

import { genders } from "../../data/genders";
import { bloodGroups } from "../../data/bloodGroups";
import { states } from "../../data/states";
import { cities } from "../../data/cities";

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
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };