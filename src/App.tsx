import { Route, Routes } from "react-router-dom";
import Toolbar from "./components/Toolbar/Toolbar";
import Page from "./pages/Page/Page";
import Admin from "./pages/Admin/Admin";

const App = () => {
  return (
    <>
      <header>
        <Toolbar />
      </header>

      <main className="container">
        <Routes>
          <Route path="/pages/admin" element={<Admin />} />
          <Route path="/pages/:pageName" element={<Page />} />
          <Route path="*" element={<h2>Not found!</h2>} />
        </Routes>
      </main>
    </>
  );
};

export default App;
