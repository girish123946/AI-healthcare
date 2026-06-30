import { TextField } from "@mui/material";
import "./FormInput.scss";

function FormInput({
  label,
  value,
  onChange,
  error,
  helperText,
  type = "text",
  disabled = false,
  multiline = false,
  rows = 1,
}) {
  return (
    <TextField
      fullWidth
      variant="outlined"
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      error={error}
      helperText={helperText}
      disabled={disabled}
      multiline={multiline}
      rows={rows}
      className="form-input"
    />
  );
}

export default FormInput;