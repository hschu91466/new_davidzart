import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import GalleryGrid from "../components/galleries/GalleryGrid";
import { getGalleries } from "../services/galleries";

function Galleries() {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadGalleries = async () => {
      try {
        const res = await getGalleries();
        setGalleries(res.data.galleries || []);
      } catch (err) {
        console.error("Error loading galleries:", err);
        setError("Unable to load galleries.");
      } finally {
        setLoading(false);
      }
    };

    loadGalleries();
  }, []);

  if (loading)
    return (
      <div className="container">
        <p role="status" aria-live="polite">
          Loading galleries…
        </p>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <p role="alert" aria-live="assertive">
          Error: {error}
        </p>
      </div>
    );

  return (
    <div className="container py-4 gallery-detail">
      <h1>Galleries</h1>

      <GalleryGrid
        galleries={galleries}
        onSelect={(slug) => navigate(`/galleries/${slug}`)}
        aria-label="Available galleries"
      />
    </div>
  );
}

export default Galleries;
