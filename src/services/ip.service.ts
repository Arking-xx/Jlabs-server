import axios from "axios";
import {prisma} from "../lib/prisma";
 

export const getIpInfo = async (ip:string) => {
    const { data } = await axios.get(`https://ipinfo.io/${ip}/geo`)
    return data;
}

export const saveSearch = async (userId: number, ip: string, result: object) => {
    const lastSearch = await prisma.searchHistory.findFirst({
        where: {userId},
        orderBy: {createdAt: 'desc'}
    })

    if(lastSearch?.ip === ip) {
        return lastSearch
    }

    return prisma.searchHistory.create({
        data: {userId, ip, result}
    })
}


export const getHistory = async (userId: number) => {
    return prisma.searchHistory.findMany({
        where: { userId },
        orderBy: {createdAt: 'desc'},
        take: 5
    })
}

export const deleteHistories = async (userId: number , historyIds: number[])  => {
    return prisma.searchHistory.deleteMany({
        where: {
            id: { in: historyIds},
            userId
        }
    })
}

export const clearHistory = async(userId: number) => {
    return prisma.searchHistory.deleteMany({
        where: {
            userId
        }
    })
}