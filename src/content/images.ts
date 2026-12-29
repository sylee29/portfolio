// Static imports so next/image knows width/height at build time.
import obWelcome from "../../public/images/ollabom/01-welcome.png";
import obMap from "../../public/images/ollabom/02-map.png";
// 03~05: real iPhone (TestFlight 1.0.1 build 16), captured through iPhone Mirroring at 402x874 and resized to 552x1200.
import obCourses from "../../public/images/ollabom/03-courses-search.png";
import obMountainCourses from "../../public/images/ollabom/04-mountain-courses.png";
import obCourseDetail from "../../public/images/ollabom/05-course-detail.png";
import obRecording from "../../public/images/ollabom/06-record-recording.png";
import obPaused from "../../public/images/ollabom/07-record-paused.png";
import obRecordDetail from "../../public/images/ollabom/08-record-detail.png";
import obCerts from "../../public/images/ollabom/09-certs.png";
import obRecordList from "../../public/images/ollabom/10-record-list.png";
import obMe from "../../public/images/ollabom/11-me.png";

import rgL1 from "../../public/images/reply-gate/demo-l1-standalone.gif";
import rgPass from "../../public/images/reply-gate/demo-pass.gif";
import rgL2 from "../../public/images/reply-gate/demo-l2-reject.gif";
import rgEsc from "../../public/images/reply-gate/demo-escalation.gif";


export const ollabomShots = {
  obWelcome, obMap, obCourses, obMountainCourses, obCourseDetail, obRecording, obPaused, obRecordDetail, obCerts, obRecordList, obMe,
};
export const replyGateGifs = { rgL1, rgPass, rgL2, rgEsc };

// 01~07: production site, logged out, 1440x900, captured 2026-12-02. File order = gallery order.
import jfHome from "../../public/images/job-fit/01-home.png";
import jfLogin from "../../public/images/job-fit/02-login.png";
import jfConditions from "../../public/images/job-fit/03-conditions.png";
import jfChat from "../../public/images/job-fit/04-chat-draft.png";
// 01-04: logged out. 05-11: logged in to the owner's account; personal details hidden in the page before capture.
import jfHowTo1 from "../../public/images/job-fit/05-how-to-1.png";
import jfHowTo2 from "../../public/images/job-fit/06-how-to-2.png";
import jfHowTo3 from "../../public/images/job-fit/07-how-to-3.png";
import jfCompare from "../../public/images/job-fit/08-compare.png";
import jfDetail from "../../public/images/job-fit/09-detail.png";
import jfDetailPrep from "../../public/images/job-fit/10-detail-prep.png";
import jfBoard from "../../public/images/job-fit/11-saved-board.png";

export const jobFitShots = {
  jfHome, jfLogin, jfConditions, jfChat, jfHowTo1, jfHowTo2, jfHowTo3, jfCompare, jfDetail, jfDetailPrep, jfBoard,
};

// Production site, 1440x900, captured 2026-12-28.
import sbGraph from "../../public/images/second-brain/01-graph.png";
import sbAnswer from "../../public/images/second-brain/02-answer.png";

export const secondBrainShots = { sbGraph, sbAnswer };

// Local review page of the 2026-12-28 run, 1440x900. Companies, postings and body text were masked before capture.
import jaReview from "../../public/images/job-automation/01-review.png";
import jaSearchLog from "../../public/images/job-automation/02-search-log.png";

export const jobAutomationShots = { jaReview, jaSearchLog };
