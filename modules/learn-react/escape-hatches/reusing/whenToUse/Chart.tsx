"use client" // don't forget this part if you use app dir to mark the whole
// file as client-side components
/*
    thanks to https://medium.com/@farrel.abyansyah/how-to-use-apexcharts-in-a-next-js-project-96e413bc9b31
    for providing a way to get apexcharts working in next.js
*/
import dynamic from "next/dynamic"
import { locationRecord } from "@/pages/api/areas"
import { ApexOptions } from "apexcharts"

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false })

export default function BarChart({
    title,
    dataset,
}: {
    title: string
    dataset: Array<locationRecord>
}) {
    const sortedDataset = dataset.sort(
        (a: locationRecord, b: locationRecord) => b.population - a.population
    )

    function getSeries(dataset: Array<locationRecord>) {
        return [{ data: dataset.map((a) => a.population) }]
    }

    function getCategories(dataset: Array<locationRecord>) {
        return dataset.map((a) => a.area)
    }

    const options: ApexOptions = {
        chart: {
            type: "bar",
            height: 380,
        },
        plotOptions: {
            bar: {
                barHeight: "100%",
                distributed: true,
                horizontal: true,
                dataLabels: {
                    position: "bottom",
                },
            },
        },
        dataLabels: {
            enabled: true,
            textAnchor: "start",
            style: {
                colors: ["#fff"],
            },
            formatter: function (val, opt) {
                return opt.w.globals.labels[opt.dataPointIndex] + ":  " + val
            },
            offsetX: 0,
            dropShadow: {
                enabled: true,
            },
        },
        stroke: {
            width: 1,
            colors: ["#fff"],
        },
        xaxis: {
            tickAmount: 4,
            categories: getCategories(sortedDataset),
        },
        yaxis: {
            labels: {
                show: false,
            },
        },
        title: {
            text: title,
            align: "center",
            floating: true,
        },
        tooltip: {
            x: {
                show: true,
            },
            y: {
                title: {
                    formatter: function () {
                        return ""
                    },
                },
            },
        },
        legend: {
            show: false,
        },
    }

    return (
        <Chart
            options={options}
            series={getSeries(sortedDataset)}
            type="bar"
            height={380}
        />
    )
}
