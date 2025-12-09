import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import "./App.css";
import { stack as defaultStack } from "./data";
import Roll from "./Roll";
import { removeRolls } from "./util";

const testRolls = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`
  .split("\n")
  .map((row) => row.split(""));

const App = () => {
  const [stack, setStack] = useState(defaultStack);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const { stack: newStack, total } = removeRolls(stack);
      if (!total) {
        clearInterval(intervalId);
        return;
      }
      setStack(newStack);
    }, 300);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <Box
      sx={{
        width: "99vw",
        height: "99vh",
        // border: "1px solid white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      {stack.map((row) => (
        <Box>
          {row.map((roll) => (
            <Roll exists={roll === "@"} />
          ))}
        </Box>
      ))}
    </Box>
  );
};

export default App;
