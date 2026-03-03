import { Request, Response } from "express";
import { getIpInfo, saveSearch, getHistory, deleteHistories, clearHistory } from "../services/ip.service";


export const lookupIp = async (req: Request, res: Response) => {
    const  ip  = req.params.ip as string
    const userId = Number(req.query.userId);
    
    const ipv4Regex =  /^(\d{1,3}\.){3}\d{1,3}$/
    if(!ipv4Regex.test(ip)){
        return res.status(400).json({ messsage: 'Invalid IP address' });
    }

    try {
        const result = await getIpInfo(ip)
        await saveSearch(userId, ip, result);
        return res.json(result);
    }catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Failed to fetch IP info'}) ;
    }
}

export const getSearchHistory = async (req: Request, res: Response) => {
    const userId = Number(req.query.userId);
    const history = await getHistory(userId);
    return res.json(history);
}

export const deleteMultipleHistory = async (req: Request, res: Response) => {
    try {
        const userId = Number(req.query.userId)
        const { ids } = req.body;
        
        if(!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({message : "ids array is required"});
        }
        const result = await deleteHistories(userId, ids);
        res.json({message: "Deleted"});
    }catch (error:any){
        console.error(error);
        res.json({error: error.message})
    }
}


export const clearAllHistory = async(req: Request, res: Response) => {
    try {
        const userId = Number(req.query.userId);
        const result = await clearHistory(userId);

        res.json({messsage: "Cleared"});
    }catch(error: any) {
        console.error(error);
        res.json({error: error.message});
    }
}