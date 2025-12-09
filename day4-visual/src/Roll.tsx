import { Box } from "@mui/material";

const size = 5;

interface Props {
  exists: boolean;
}

const Roll = ({ exists }: Props) => {
  return (
    <Box
      sx={{
        width: `${size}px`,
        height: `${size}px`,
        // background: exists ? "rgba(96, 181, 138, 1)" : "none",
        background: "rgba(96, 181, 138, 1)",
        m: 0.5,
        borderRadius: "50%",
        transition: "opacity 1.5s ease",
        opacity: exists ? 1 : 0,
      }}
    ></Box>
  );
};

export default Roll;
