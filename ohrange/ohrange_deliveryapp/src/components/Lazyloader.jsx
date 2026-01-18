import { useEffect, useState } from "react"
import react from react
import {View, Text, FlatList} from "react-native"
import axios from axios

export default function InfiniteScroll (){
    const [data, setData] = useState([])
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)

    const pages =10

     const fetchData =async() =>{
        try{
            const response= await axios.get("https://api.awgfinserv.com/api/purchaseplans",{
                params :{_limit:pages, _pagenumber:pages},
            })

            const result = await response.json()
            const newdata = response.data();
          
            if(result.length !== 10){
                setData((prevData) =>[...prevData, ...result]);
            }
            else{
             setHasMore(false)
            }
        }  
        catch(error){
        console.error("error fetching", error)
        } 
     }
     
     useEffect (()=>{
        fetchData(pagenumber)
     },{pagenumber})

    const handleLoadAfterEnd =( )=>{
        if (hasMore && !loading){
            setPage((prevPage) => prevPage +1)

        }
    }
     const renderItem =({item}) =>{
        <View>
            <Text>bank:{item.selectedBank}</Text>
            <Text>bank:{item.amount}</Text>

        </View>
     }
    return(
         <FlatList 
          data={data}
          keyExtractor={(item) =>item.id.toString()}
          renderItem={renderItem}
           onEndReached={handleLoadAfterEnd}
           onEndReachedThreshold={0.5}
         />
    )
}