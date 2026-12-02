import { useState, useEffect, Suspense } from "react";
import RepoCard from "../RepoCard/RepoCard";
import Alert from "../ui/Alert";
import CardSkeleton from "../ui/CardSkeleton";

type PinnedRepos = {
  author: string;
  name: string;
  repo: string;
  link: string;
  description: string;
  image: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  e: string;
};

export default function RepoList() {
    const [repos, setRepos] = useState<PinnedRepos[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
  
    useEffect(() => {
      const fetchRepos = async () => {
        try {
          const response = await fetch(
            "https://pinned.berrysauce.dev/get/NaimDeb"
          );
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          const data = await response.json();
          if (data.length === 0) {
            throw new Error("No pinned repos found");
          }
          setRepos(
            data.map((r: any) => ({
              ...r,
              repo: r.name,
              link: `https://github.com/${r.author}/${r.name}`,
            }))
          );
        } catch (error: any) {
          if (error.message === "Network response was not ok") {
            setError("Your network may be down. Please try again.");
          } else if (error.message === "No pinned repos found") {
            setError("No pinned repos found");
          } else {
            setError("Error fetching repos");
          }
          console.error("Error fetching repos:", error);
        } finally {
          setLoading(false);
        }
      };
  
      fetchRepos();
    }, []);
  
    return (
      <>
        <div className="flex flex-wrap items-center justify-center gap-8 md:grid-cols-[repeat(auto-fit,minmax(20rem,1fr))]">
        {loading ? (
          // Show multiple skeletons while loading
          Array(6).fill(0).map((_, index) => (
            <CardSkeleton key={index} />
          ))
        ) : (
          repos.map((repo) => (
            <RepoCard key={repo.name} {...repo} />
          ))
        )}
        </div>
        {error && <Alert message={error} />}
      </>
    );
  }
