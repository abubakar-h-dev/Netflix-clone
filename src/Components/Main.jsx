import { Card, CardMedia } from '@mui/material'
import React, { useState } from 'react'
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
const Main = () => {

    const [col, setcol] = useState(<FavoriteIcon />)


    return (
        <div className='h-screen bg-[#24221f] text-white'>
            <div className='flex justify-around items-center space-y-3'>
                <Card className='shake' sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://static.tnn.in/thumb/msid-109221480,thumbsize-1008909,width-1280,height-720,resizemode-75/109221480.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button>{col}<AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://static.toiimg.com/photo/90518208.cms' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://assets-in.bmscdn.com/discovery-catalog/events/et00357490-caclevafut-landscape.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://assets-in.bmscdn.com/discovery-catalog/events/et00357490-caclevafut-landscape.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
            </div>

            <div className='flex justify-around items-center mt-5'>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://img1.hotstarext.com/image/upload/f_auto,t_hcdl/sources/r1/cms/prod/7778/1710554557778-h' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://i.ytimg.com/vi/L0yEMl8PXnw/maxresdefault.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://i.ytimg.com/vi/GrJTKATo-_c/maxresdefault.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://i.ytimg.com/vi/GrJTKATo-_c/maxresdefault.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
            </div>

            <div className='flex justify-around items-center mt-5'>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://img1.hotstarext.com/image/upload/f_auto,t_web_m_1x/sources/r1/cms/prod/436/1630436-h-18323ab5427d' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyDZe2Jyqq5JQYkwtJBLWoz7WA62V6-NesvQ&s' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://media.mpcvfx.com/app/uploads/2022/06/RRR.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
                <Card sx={{ maxWidth: 350, backgroundColor: '#171615', color: 'white' }}>
                    <CardMedia sx={{ height: 149 }}
                        image='https://media.mpcvfx.com/app/uploads/2022/06/RRR.jpg' />
                    <div className=''>
                        <p className='mb-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum, dolorum.</p>
                        <div className='flex justify-around items-center mb-4'>
                            <button><FavoriteIcon />Like</button>
                            <button><AddShoppingCartIcon />Add to Card</button>
                        </div>
                    </div>

                </Card>
            </div>
        </div>
    )
}

export default Main