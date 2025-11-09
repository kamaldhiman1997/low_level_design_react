import React, { useEffect, useState } from 'react';
import Shimmer from '../../components/Shimmer';
import MemeBox from '../../components/MemeBox';

export default function Memes() {
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMemes();
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const fetchMemes = () => {
    setLoading(true);
    fetch('https://meme-api.com/gimme/20')
      .then((res) => res.json())
      .then((data) => {
        if (data?.memes.length === 0) {
          setMemes((prev) => [...prev, ...data?.memes]);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight) {
      fetchMemes();
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold ">Memes</h1>
      <div className="flex flex-wrap gap-4 justify-center p-2 ">
        {memes.map((meme, index) => (
          <MemeBox key={meme.title + index} meme={meme} />
        ))}
        {loading && <Shimmer />}
      </div>
    </>
  );
}
