'use client';
import { Box } from "@mui/material";
import Overview from "./Overview";
import { useSelector, useDispatch } from "react-redux";
import { 
  selectDoctorID, 
  setDoctorID                // <-- you must have this action in your slice
} from "@/redux/features/doctorSlice";
import Loader from "@/app/(components)/Loader";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const doctorID = useSelector(selectDoctorID);
  const dispatch = useDispatch();
  const router = useRouter();

  // Redirect if doctorID is missing
  useEffect(() => {
    if (!doctorID) {
      router.replace('/');
    }
  }, [doctorID, router]);

  // Idle timer → increments doctorID or navigates after reaching 74
  useEffect(() => {
    let idleTimeout;

    const startIdleTimer = () => {
      clearTimeout(idleTimeout);
      idleTimeout = setTimeout(() => {
        
        if (doctorID < 74) {
          dispatch(setDoctorID(doctorID + 1));
        } else {
          dispatch(setDoctorID(23));
        }

      }, 10000); // 10 seconds with no activity
    };

    const resetTimerOnActivity = () => {
      startIdleTimer();
    };

    const activityEvents = ["mousemove", "mousedown", "keydown", "touchstart"];

    activityEvents.forEach((event) => {
      window.addEventListener(event, resetTimerOnActivity);
    });

    startIdleTimer();

    return () => {
      clearTimeout(idleTimeout);
      activityEvents.forEach((event) => {
        window.removeEventListener(event, resetTimerOnActivity);
      });
    };
  }, [doctorID, dispatch, router]);

  if (!doctorID) return null;

  return (
    <Box display="flex" width="100%" flexDirection='column'>
      <Overview />
    </Box>
  );
}
