import { type ChangeEvent, type SubmitEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosApi from "../../axiosApi";
import type { PageData, PagesList } from "../../types";

const initialState: PageData = {
  title: "",
  content: "",
};

const Admin = () => {
  const navigate = useNavigate();

  const [pages, setPages] = useState<string[]>([]);
  const [selectedPage, setSelectedPage] = useState("home");
  const [form, setForm] = useState<PageData>(initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPages = async () => {
      const { data } = await axiosApi<PagesList>("/pages.json");

      setPages(Object.keys(data));
    };

    void fetchPages();
  }, []);

  useEffect(() => {
    const fetchPage = async () => {
      const { data } = await axiosApi<PageData>(`/pages/${selectedPage}.json`);

      setForm(data);
    };

    void fetchPage();
  }, [selectedPage]);

  const onChangePage = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedPage(e.target.value);
  };

  const onChangeHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
  };

  const onSubmitHandler = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    await axiosApi.put(`/pages/${selectedPage}.json`, form);
    setLoading(false);

    navigate(`/pages/${selectedPage}`);
  };

  return (
    <div>
      <h3 className="mt-2 mb-3">Edit page</h3>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form onSubmit={onSubmitHandler}>
            <div className="mb-3">
              <label htmlFor="page" className="form-label">
                Select page
              </label>
              <select
                className="form-select"
                id="page"
                value={selectedPage}
                onChange={onChangePage}
              >
                {pages.map((page) => (
                  <option key={page} value={page}>
                    {page}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="title" className="form-label">
                Title
              </label>
              <input
                type="text"
                className="form-control"
                id="title"
                name="title"
                value={form.title}
                onChange={onChangeHandler}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="content" className="form-label">
                Content
              </label>
              <textarea
                className="form-control"
                id="content"
                rows={4}
                name="content"
                value={form.content}
                onChange={onChangeHandler}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm"
                    aria-hidden="true"
                  ></span>
                  <span role="status"> Saving...</span>
                </>
              ) : (
                <>Save</>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Admin;
