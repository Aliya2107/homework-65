import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosApi from '../../axiosApi';
import type { PageData } from '../../types';
import Spinner from '../../components/Spinner/Spinner';

const Page = () => {
  const { pageName } = useParams() as { pageName: string };

  const [page, setPage] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        setLoading(true);

        const { data } = await axiosApi<PageData>(
          `/pages/${pageName}.json`
        );

        setPage(data);
      } finally {
        setLoading(false);
      }
    };

    void fetchPage();
  }, [pageName]);

  if (loading) {
    return <Spinner />;
  }

  if (!page) {
    return <h2>Page not found!</h2>;
  }

  return (
    <div>
      <h1>{page.title}</h1>
      <p>{page.content}</p>
    </div>
  );
};

export default Page;