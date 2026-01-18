import React from 'react'
import { Card, CardBody } from "@windmill/react-ui";
import Skeleton from "react-loading-skeleton";

const CardItemTwo = ({
    mode,
    title,
    Icon,
    className,
    price,
    cash,
    card,
    credit,
    loading,
    title2,
}) => {
    return (
        <>
            {loading ? (
                <Skeleton
                    count={4}
                    height={40}
                    className="dark:bg-gray-800 bg-gray-200"
                    baseColor={`#f9f9f9`}
                    highlightColor={`"#f8f8f8"`}
                />
            ) : (
                <>

                    <Card className="flex justify-center text-center h-full">
                        <CardBody
                            className={`border border-gray-200 dark:border-gray-800 w-full p-6 rounded-lg ${className}`}
                        >
                            <div
                                className={`text-center inline-block text-3xl ${className}`}
                            >
                                <Icon />
                            </div>
                            <div>
                                <p className="mb-3 text-base font-medium text-gray-50 dark:text-gray-100">
                                    {`${title2}`}
                                </p>
                                <p className="text-2xl font-bold leading-none text-gray-50 dark:text-gray-50">
                                    {/* ${Math.round(price)} */}
                                    {price}
                                </p>
                            </div>
                        </CardBody>
                    </Card>

                </>
            )}
        </>
    );
};

export default CardItemTwo;
