// import { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import type { AssetDto } from '../Types/assetDtos';
// import { api } from '../../../API/axiosInstance';
// import AssetDetailsView from './AssetDetailsView';
// import { useAppDispatch, useAppSelector } from '../../../app/hook';
// import { GetAssetAssignHistory } from '../../Asset_Assignment/assignmentSlice';
// export default function AssetDetailsPage() {
//   const { id } = useParams<{ id: string }>();
//   const dispatch = useAppDispatch();
//   const [asset, setAsset] = useState<AssetDto | null>(null);
//   const assetAssignment = useAppSelector((s) => s.assetAssignment.assetAssignment);
//   useEffect(() => {
//     if (!id) return;

//     const fetchAsset = async () => {
//       try {
//         const response = await api.get(`Assest/${id}`);
//         setAsset(response.data);
//       } catch (error) {
//         console.error('خطأ في جلب الاصل:', error);
//       }
//     };
//     fetchAsset();
//     dispatch(GetAssetAssignHistory(Number(id)));
//   }, [id, dispatch]);

//   return <AssetDetailsView history={assetAssignment} asset={asset} />;
// // }

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { AssetDto } from '../Types/assetDtos';
import { api } from '../../../API/axiosInstance';
import AssetDetailsView from './AssetDetailsView';
import { useAppDispatch, useAppSelector } from '../../../app/hook';
import { GetAssetAssignHistory } from '../../Asset_Assignment/assignmentSlice';
export default function AssetDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [asset, setAsset] = useState<AssetDto | null>(null);

  const dispatch = useAppDispatch();

  const assetAssignment = useAppSelector((s) => s.assetAssignment.assetAssignment);

  useEffect(() => {
    if (!id) return;

    const fetchAsset = async () => {
      try {
        const response = await api.get(`Assest/${id}`);
        setAsset(response.data);
      } catch (error) {
        console.error('خطأ في جلب الاصل:', error);
      }
    };
    fetchAsset();
    dispatch(GetAssetAssignHistory(Number(id)));
  }, [id, dispatch]);

  return <AssetDetailsView history={assetAssignment} asset={asset} />;
}
