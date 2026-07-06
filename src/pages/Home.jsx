import React, { useEffect, useState } from 'react'
import { Container, PostCard } from '../components/Index'
import appwriteService from '../appwrite/config'
import bgImage from "../assets/BgImage.jpg"

function Home() {
    const [post, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

    if (post.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center bg-background">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold text-text-dark transition-colors duration-300 hover:text-primary">
                                Login to read Documents!
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className="w-full py-8 bg-background">
            <Container>
                <div className="flex flex-wrap">
                    {post.map((post) => (
                        <div
                            key={post.$id}
                            className="p-2 w-1/4 transition-all duration-300"
                        >
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home