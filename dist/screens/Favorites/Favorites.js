"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _UserSidebar = _interopRequireDefault(require("../../components/UserSidebar/UserSidebar"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _RoomOutlined = _interopRequireDefault(require("@mui/icons-material/RoomOutlined"));
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _AuthContext = require("../../contexts/AuthContext");
var _FavoriteBorderOutlined = _interopRequireDefault(require("@mui/icons-material/FavoriteBorderOutlined"));
var _Favorite = _interopRequireDefault(require("@mui/icons-material/Favorite"));
var _SnackBarContext = require("../../contexts/SnackBarContext");
var _StoreCard = _interopRequireDefault(require("../../components/StoreCard/StoreCard"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function FavoritesPage() {
  const {
    user
  } = (0, _AuthContext.useAuth)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [favouriteStores, setFavouriteStore] = (0, _react.useState)([]);
  const [loadingFavId, setLoadingFavId] = (0, _react.useState)(null);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [alertMessage, setAlertMessage] = (0, _react.useState)('');
  (0, _react.useEffect)(() => {
    const fetchUserFavStores = async () => {
      try {
        const {
          data
        } = await _axiosClient.default.get(`/getUserFavStores/${user.id}`);
        const storesWithFlag = data.stores.map(s => ({
          ...s,
          isFav: true
        }));
        setFavouriteStore(storesWithFlag);
        // console.log(storesWithFlag);
      } catch (error) {
        console.error('Error fetching user fav stores ', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserFavStores();
  }, [user.id]);
  const handleAddToFav = async store => {
    setLoadingFavId(store.id);
    try {
      const payload = {
        store_id: store.id,
        user_id: user.id
      };
      let data;
      if (store.isFav) {
        ({
          data
        } = await _axiosClient.default.post('removeFromFavourite', payload));
      } else {
        ({
          data
        } = await _axiosClient.default.post('addToFavourite', payload));
      }
      setAlertMessage(data.message);
      setTimeout(() => {
        setAlertMessage('');
      }, 2000);
      setFavouriteStore(prevStores => prevStores.map(s => s.id === store.id ? {
        ...s,
        isFav: !s.isFav
      } : s));
    } catch (error) {
      console.error('Failed to add or remove to favourites', error);
    } finally {
      setLoadingFavId(null);
    }
  };
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, "success");
    }
  }, [alertMessage]);
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "profile"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex"
  }, /*#__PURE__*/_react.default.createElement(_UserSidebar.default, null), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "content",
    sx: {
      padding: "40px"
    }
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2"
  }, "Favorites"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "slider",
    sx: {
      position: 'relative'
    }
  }, favouriteStores && favouriteStores.length > 0 ? favouriteStores.map(singleStore =>
  /*#__PURE__*/
  // <Link className='linkTOStoresFav' to={ROUTES.getStoreFrontPage(singleStore.slug)}>
  //     <Box className="singleSlide">
  //         <Box className="lsideImg" display='flex' alignItems='center' justifyContent='center' sx={{overflow:'hidden', height:'330px',borderRadius:'10px 10px 0px 0px'}}>
  //             <img src={`${process.env.REACT_APP_IMG_URL}${singleStore.thumbnail}`} alt="" />
  //         </Box>
  //         <Box display='flex' flexDirection='column' gap="20px" className="slideInfo" sx={{background:'white',borderRadius:'0px 0px 10px 10px', padding:'15px 10px'}}>
  //             <Box className="titleRating" display='flex' alignItems='center' justifyContent='space-between'>
  //                 <Box className="title">
  //                     <Typography variant='h4' sx={{fontSize:'18px',fontFamily:'Barlow',fontWeight:'600'}}>{singleStore.title}</Typography>
  //                 </Box>
  //                 <Box className="remove_fav">
  //                     {loadingFavId === singleStore.id ? <CircularProgress size="20px"/> : 
  //                         <div
  //                             className="save"
  //                             onClick={(e) => {
  //                                 e.preventDefault();
  //                                 e.stopPropagation();
  //                                 handleAddToFav(singleStore);
  //                             }}
  //                             >
  //                             {singleStore.isFav ? (
  //                                 <Tooltip title="Remove from favourites">
  //                                     <FavoriteIcon />
  //                                 </Tooltip>
  //                             ) : (
  //                                 <Tooltip title="Add to favourites">
  //                                 <FavoriteBorderOutlinedIcon />
  //                                 </Tooltip>
  //                             )}
  //                         </div>
  //                     }
  //                 </Box>
  //             </Box>
  //             <Box className="address" display='flex' alignItems='center'>
  //                 <RoomOutlinedIcon sx={{color:'#333333'}} />
  //                 <Typography variant='body1' sx={{fontSize:'14px',fontFamily:'Barlow',color:'#333333',whiteSpace:'nowrap',textOverflow:'ellipsis',overflow:'hidden'}}>{singleStore.address}</Typography>
  //             </Box>
  //             <Box className="storeType" sx={{border:'1px solid #D7D7D7', borderRadius:'10px',width:'50%',margin:'0 auto',padding:'8px'}} textAlign='center'>
  //                 <Typography variant='body1' sx={{fontSize:'18px',fontFamily:'Barlow',fontWeight:'600',color:'#333333'}}>{singleStore.type || 'Saloon'}</Typography>
  //             </Box>
  //         </Box>
  //     </Box>
  // </Link>
  _react.default.createElement(_StoreCard.default, {
    storeDetails: singleStore
  })) : /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h6"
  }, "No favorites store yet"))))));
}
var _default = exports.default = FavoritesPage;