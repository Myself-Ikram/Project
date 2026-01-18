const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const path = require("path");

const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const workShopRoutes = require("./routes/workShopRoutes");
const paperAbstractRoutes = require("./routes/paperAbstractRoutes");
const posterRoutes = require("./routes/posterRoutes");
const mobileUserRoutes = require("./routes/mobileUserRoutes");
const exhibitorRoutes = require("./routes/exhibitorRoutes");
const abstractRoutes = require("./routes/abstractRoute");
const OrganizationComRoutes = require("./routes/organizationComRoutes");
const DownloadRoutes = require("./routes/downloadRoutes");
const QuickLinkRoutes = require("./routes/quickLinkRoutes");
const Schedules = require("./routes/viewSpeakerAndDelegateSchedule");
const ContactUs = require("./routes/contactUsRoutes");
const Day = require("./routes/dayRoute");
const Quiz = require("./routes/quizRoutes");
const Scanner = require("./routes/scannerProfileRoute");
const Attendace = require("./routes/attendanceRoute");
const ExhibitorAttendace = require("./routes/exhibitorAttendanceRoute");
const hotelFormRoutes = require("./routes/hotelFormRoutes");

const app = express();
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/public", express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/receipts", express.static(path.join(__dirname, "receipts")));

app.use("/api/admin/iria", adminRoutes);
app.use("/api/iria/user", userRoutes);
app.use("/api/iria/workshop", workShopRoutes);
app.use("/api/iria/paper-abstract", paperAbstractRoutes);
app.use("/api/iria/poster", posterRoutes);
app.use("/api/iria/mobile-user", mobileUserRoutes);
app.use("/api/admin/exhibitor", exhibitorRoutes);
app.use("/api/admin/abstract", abstractRoutes);
app.use("/api/admin/organization", OrganizationComRoutes);
app.use("/api/admin/downloads", DownloadRoutes);
app.use("/api/admin/quicklink", QuickLinkRoutes);
app.use("/api/iria/schedule", Schedules);
app.use("/api/admin/contactus", ContactUs);
app.use("/api/admin/day", Day);
app.use("/api/admin/quiz", Quiz);
app.use("/api/admin/scanner", Scanner);
app.use("/api/admin/attendance", Attendace);
app.use("/api/admin/exhibitor-attendance", ExhibitorAttendace);
app.use("/api/admin/hotel", hotelFormRoutes);

module.exports = app;
