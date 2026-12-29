import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import BrowseItems from "./pages/BrowseItems";
import Dashboard from "./pages/Dashboard";
import ItemDetails from "./pages/ItemDetails";
import ReportItem from "./pages/ReportItem";

const STUDENT_NAME = "Alok Yadav";
const STUDENT_ROLL_NUMBER = "UPDATE_ROLL_NUMBER";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="container main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/report" element={<ReportItem />} />
            <Route path="/items" element={<BrowseItems />} />
            <Route path="/items/:id" element={<ItemDetails />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="container footer-inner">
            <span>Campus Lost &amp; Found Portal</span>
            <span>
              {STUDENT_NAME} &middot; Roll No: {STUDENT_ROLL_NUMBER}
            </span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
