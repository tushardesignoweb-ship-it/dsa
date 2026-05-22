import React from 'react';

const db = [
    "artificial intelligence ethics 2026",
    "best electric cars 2026 reviews",
    "climate change impacts site:reddit.com",
    "quantum computing breakthroughs",
    "space exploration Mars mission updates",
    "healthy vegan recipes easy",
    "stock market predictions 2026",
    "(puppy OR kitten) cute filter:images",
    "machine learning tutorials python",
    "world news today Ukraine Russia",
    "best sci-fi books 2025",
    "home workout routines no equipment",
    "cryptocurrency Bitcoin price forecast",
    "funny memes 2026",
    "travel destinations Europe budget"
];

const SearchingIndicator = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [results, setResults] = React.useState([]);

  // Cache for capitalized + highlighted versions
  const highlightCache = React.useRef(new Map());

  const capitalizeAndHighlight = (query, searchInput) => {
    const lowerSearch = searchInput.toLowerCase();
    const cacheKey = `${query}|${lowerSearch}`;

    if (highlightCache.current.has(cacheKey)) {
      return highlightCache.current.get(cacheKey);
    }

    const capitalized = query
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    const highlighted = capitalized.replace(
      new RegExp(`(${escapeRegExp(searchInput)})`, 'gi'),
      '<mark>$1</mark>'
    );

    highlightCache.current.set(cacheKey, highlighted);
    return highlighted;
  };

  // Helper to escape special regex chars (safe replace)
  const escapeRegExp = (string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  const handleChange = (e) => {
    const inputValue = e.target.value.trim();
    const lowerInput = inputValue.toLowerCase();

    setSearchTerm(inputValue);

    if (inputValue === '') {
      setResults([]);
      return;
    }

    // Step 1: Filter (this is fast, no need to cache)
    const matchedQueries = db.filter((query) =>
      query.toLowerCase().includes(lowerInput)
    );

    // Step 2: Map to results using cached highlighting
    const resultsObjects = matchedQueries.map((query, index) => ({
      id: `${query}-${index}`, // better key
      label: capitalizeAndHighlight(query, inputValue),
      query: query,
    }));

    setResults(resultsObjects);
  };

  return (
    <div className='mx-auto h-screen w-1/2 my-4 p-4 border rounded'>
      <label htmlFor="search">Search:</label>
      <div className='mx-auto w-full relative'>
        <input
          type="text"
          id="search"
          className='ml-2 p-2 border w-full rounded'
          value={searchTerm}
          onChange={handleChange}
          placeholder="Type to search..."
        />
        {results.length > 0 && (
          <ul className='absolute left-0 right-0 bg-white border rounded shadow-lg mt-1 max-h-96 overflow-y-auto z-10'>
            {results.map((item) => (
              <li
                key={item.id}
                className='px-4 py-3 hover:bg-gray-100 cursor-pointer border-b last:border-b-0'
              >
                <div
                  dangerouslySetInnerHTML={{ __html: item.label }}
                  className='font-medium'
                />
                <small className='text-gray-600 block'>{item.query}</small>
              </li>
            ))}
          </ul>
        )}
        {searchTerm && results.length === 0 && (
          <div className='absolute left-0 right-0 bg-white border rounded shadow-lg mt-1 p-4 text-gray-500'>
            No results found.
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchingIndicator;