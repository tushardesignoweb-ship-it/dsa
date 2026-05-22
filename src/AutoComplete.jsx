import { useState, useEffect } from "react";
import React from "react";
export default function Autocomplete() {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [loading, setLoading] = useState(false);



    function useDebounce(value, delay) {
        const [debouncedValue, setDebouncedValue] = useState(value);

        useEffect(() => {
            const timer = setTimeout(() => {
                setDebouncedValue(value);
            }, delay);

            return () => clearTimeout(timer);
        }, [value, delay]);

        return debouncedValue;
    }

    const highlightText = (text, query) => {
        if (!query) return text;

        const regex = new RegExp(`(${query})`, "gi");
        const parts = text.split(regex);

        return parts.map((part, i) =>
            part.toLowerCase() === query.toLowerCase()
                ? <mark key={i}>{part}</mark>
                : part
        );
    };


    const debouncedQuery = useDebounce(query, 500);

    useEffect(() => {
        if (!debouncedQuery) {
            setSuggestions([]);
            return;
        }

        setLoading(true);

        fetch(`https://dummyjson.com/products/search?q=${debouncedQuery}`)
            .then(res => res.json())
            .then(data => setSuggestions(data.products || []))
            .finally(() => setLoading(false));
    }, [debouncedQuery]);

    const handleKeyDown = (e) => {
        if (e.key === "ArrowDown") {
            setActiveIndex(i => Math.min(i + 1, suggestions.length - 1));
        }
        if (e.key === "ArrowUp") {
            setActiveIndex(i => Math.max(i - 1, -1));
        }
        if (e.key === "Enter" && activeIndex >= 0) {
            setQuery(suggestions[activeIndex].title);
            setSuggestions([]);
        }
    };

    return (
        <div style={{ width: 300 }}>
            <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search products..."
            />

            {loading && <p>Loading...</p>}

            <ul>
                {suggestions.map((item, index) => (
                    <li
                        key={item.id}
                        style={{
                            background: index === activeIndex ? "#eee" : "transparent"
                        }}
                    >
                        {highlightText(item.title, query)}
                    </li>
                ))}
            </ul>
        </div>
    );
}
