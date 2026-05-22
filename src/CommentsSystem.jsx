import React, { useEffect, useState } from 'react'

const CommentsSystem = () => {

    const [comments, setComments] = useState([]);
    const [replies, setReplies] = useState([]);

    const [replyFilter, setReplyFilter] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [searchReplyTerm, setSearchReplyTerm] = useState("");
    const [showReply, setShowReply] = useState(false);
    const [currentCmtId, setCurrentCmtId] = useState("");
    const [openReplies, setOpenReplies] = useState([]);

    const addComment = () => {
        setComments((prev) => [
            ...prev, {
                cmt: searchTerm,
                votes: 0,
                like: false,
                dislike: false,
                reply: {},
                id: Math.floor(Math.random(10) * 1000)
            }
        ])
        setSearchTerm("");
    }

    const deleteComment = (cmtId) => {
        setComments((prev) => (prev.filter((item) => item?.id !== cmtId)))
    }

    const addReply = (cmtId) => {
        setReplies((prev) => [
            ...prev, {
                cmt: searchReplyTerm,
                votes: 0,
                like: false,
                dislike: false,
                reply: {},
                id: Math.floor(Math.random(10) * 1000),
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString(),
                commentId: cmtId,
            }
        ])
    }

    useEffect(() => {
        setReplyFilter((prev) => {
            const res = replies?.filter((items) => items?.commentId === currentCmtId)
            return res
        })
    }, [currentCmtId, replies])

    const toggleReply = (id) => {
        setOpenReplies((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id) // close
                : [...prev, id] // open
        );
    };


    return (
        <div className='space-y-3 p-5'>
            <h2>Nested component system</h2>
            <div className='flex gap-3'>
                <input
                    type="text"
                    className='border'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                    className='bg-blue-400 text-white px-2 rounded-sm cursor-pointer'
                    onClick={addComment}
                >Add Comment</button>
            </div>
            <div>
                {
                    comments?.map((item) => {
                        return (
                            <div className='bg-red-50 p-5 space-y-2'>
                                <p>{item?.cmt}</p>
                                <p>Votes: <span>{item?.votes}</span></p>
                                <div className='flex gap-2 relative'>
                                    <button className='bg-blue-400 text-white px-2 rounded-sm'>👍</button>
                                    <button className='bg-blue-400 text-white px-2 rounded-sm'>👎</button>
                                    <button
                                        className="bg-blue-400 text-white px-2 rounded-sm cursor-pointer"
                                        onClick={() => toggleReply(item.id)}
                                    >
                                        Reply
                                    </button>
                                    <button className='bg-blue-400 text-white px-2 rounded-sm'>Edit</button>
                                    <button
                                        className='bg-blue-400 text-white px-2 rounded-sm'
                                        onClick={() => deleteComment(item?.id)}
                                    >Delete</button>
                                </div>
                                {openReplies.includes(item.id) && (
                                    <div className="flex gap-3">
                                        <input
                                            type="text"
                                            className="border"
                                            value={searchReplyTerm}
                                            onChange={(e) => setSearchReplyTerm(e.target.value)}
                                        />
                                        <button
                                            className="bg-blue-400 text-white px-2 rounded-sm cursor-pointer"
                                            onClick={() => addReply(item.id)}
                                        >
                                            Submit Reply
                                        </button>
                                    </div>
                                )}
                                {openReplies.includes(item.id) &&
                                    replies
                                        .filter((reply) => reply.commentId === item.id)
                                        .map((reply) => (
                                            <div key={reply.id} className="bg-red-50 p-5 space-y-2 ml-5">
                                                <p>{reply.cmt}</p>
                                                <p>Votes: {reply.votes}</p>
                                                <p>{reply.date}, {reply.time}</p>
                                            </div>
                                        ))}

                            </div>
                        )
                    })
                }
            </div>
        </div >
    )
}

export default CommentsSystem;