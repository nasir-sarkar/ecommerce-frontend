import { useState, useEffect, useRef } from 'react'

// SVG Icons (verbatim from source)

const InfoSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
    <path d="M8,16a8,8,0,1,1,8-8A8.024,8.024,0,0,1,8,16ZM8,1.333A6.667,6.667,0,1,0,14.667,8,6.686,6.686,0,0,0,8,1.333Z" fill="#9da3ae"/>
    <path d="M10.6,15a.926.926,0,0,1-.667-.333c-.333-.467-.067-1.133.667-2.933.133-.267.267-.6.4-.867a.714.714,0,0,1-.933-.067.644.644,0,0,1,0-.933A3.408,3.408,0,0,1,11.929,9a.926.926,0,0,1,.667.333c.333.467.067,1.133-.667,2.933-.133.267-.267.6-.4.867a.714.714,0,0,1,.933.067.644.644,0,0,1,0,.933A3.408,3.408,0,0,1,10.6,15Z" transform="translate(-3.262 -3)" fill="#9da3ae"/>
    <circle cx="1" cy="1" r="1" transform="translate(8 3.333)" fill="#9da3ae"/>
    <path d="M12.833,7.167a1.333,1.333,0,1,1,1.333-1.333A1.337,1.337,0,0,1,12.833,7.167Zm0-2a.63.63,0,0,0-.667.667.667.667,0,1,0,1.333,0A.63.63,0,0,0,12.833,5.167Z" transform="translate(-3.833 -1.5)" fill="#9da3ae"/>
  </svg>
)

const PlusCircleSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#19c553" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
  </svg>
)

const TimesSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="#f1416c" strokeWidth="2" strokeLinecap="round">
    <line x1="1" y1="1" x2="13" y2="13"/><line x1="13" y1="1" x2="1" y2="13"/>
  </svg>
)

const FLAG_EN = 'https://demo.activeitzone.com/ecommerce_repo/public/assets/img/flags/en.png'
const FLAG_BD = 'https://demo.activeitzone.com/ecommerce_repo/public/assets/img/flags/bd.png'
const FLAG_SA = 'https://demo.activeitzone.com/ecommerce_repo/public/assets/img/flags/sa.png'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const PH = '/images/Placeholder.png'

// Side nav tabs
const SIDE_TABS = [
  { id: 'home_slider',      label: 'Home Slider' },
  { id: 'flash_sale',       label: 'Flash Sale' },
  { id: 'flash_deal_2',     label: 'Flash Sale Deal' },
  { id: 'banner_1',         label: 'Banner Level 1' },
  { id: 'banner_2',         label: 'Banner Level 2' },
  { id: 'auction',          label: 'Auction Products', badge: 'Addon' },
  { id: 'classifieds',      label: 'Classifieds' },
  { id: 'newestPreorder',   label: 'Newest Preorder Products' },
  { id: 'all_products',     label: 'More Products' },
]

// Spinner
const Spin = () => (
  <svg className="w-4 h-4 animate-spin inline" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
  </svg>
)

// Image upload helper with working file input
function ImgUpload({ value, onFileChange, onRemove, uploading, label }) {
  const fileInputRef = useRef(null)

  const handleBrowseClick = () => {
    fileInputRef.current.click()
  }

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[13px] font-medium text-[#232734] mb-[6px]">
          {label}
        </label>
      )}
      <div className="flex" style={{ border: '1px solid #e4e5eb', borderRadius: 4 }}>
        <button
          type="button"
          onClick={handleBrowseClick}
          className="flex items-center px-3 text-[12px] font-medium text-[#575b6a] shrink-0"
          style={{ background: 'rgba(143,151,171,0.15)', borderRight: '1px solid #e4e5eb', borderRadius: '4px 0 0 4px' }}
        >
          Browse
        </button>
        <div
          className="flex-1 px-3 py-[6px] text-[12px] text-[#575b6a] truncate"
          style={{ background: '#fff', borderRadius: '0 4px 4px 0' }}
        >
          {value ? (value.split('/').pop() || 'image selected') : 'Choose File'}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="hidden"
        />
      </div>
      {uploading && (
        <p className="text-xs text-blue-600 flex items-center gap-1"><Spin /> Uploading…</p>
      )}
      {!uploading && value && (
        <div className="flex items-center gap-3 mt-2">
          <img src={value} alt="preview"
            className="w-24 h-16 object-cover rounded-lg border border-gray-200"
            onError={e => { e.target.src = PH }} />
          <button type="button" onClick={onRemove}
            className="text-xs text-red-500 hover:text-red-700 hover:underline">
            Remove
          </button>
        </div>
      )}
    </div>
  )
}


function SliderRow({ imgUrl, linkUrl, onImgChange, onLinkChange, onRemove, uploading }) {
  return (
    <div className="p-3 mb-3 remove-parent" style={{ border: '1px dashed #e4e5eb' }}>
      <div className="flex flex-wrap gap-[5px]">
        <div className="flex-[0_0_auto] w-full md:w-[41.6667%]">
          <ImgUpload
            value={imgUrl}
            uploading={uploading}
            onFileChange={onImgChange}
            onRemove={onRemove}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="mb-0">
            <input
              type="text"
              className="w-full px-3 py-[6px] text-[12px] text-[#575b6a]"
              style={{ border: '1px solid #e4e5eb', borderRadius: 4 }}
              placeholder="http://"
              value={linkUrl}
              onChange={onLinkChange}
            />
          </div>
        </div>
        <div className="shrink-0 flex items-start pt-[2px]">
          <button
            type="button"
            onClick={onRemove}
            className="w-[28px] h-[28px] rounded-full flex items-center justify-center"
            style={{ background: '#fff4f8', border: 'none', marginTop: 2 }}
          >
            <TimesSvg />
          </button>
        </div>
      </div>
    </div>
  )
}

// Product Selector Row with image
function ProductSelectorRow({ product, onRemove }) {
  return (
    <div className="p-3 mb-3 flex items-center justify-between" style={{ border: '1px dashed #e4e5eb', background: '#f8f9fa' }}>
      <div className="flex items-center gap-3 flex-1">
        <img src={product.image || PH} alt={product.title} className="w-10 h-10 object-cover rounded" onError={e => { e.target.src = PH }} />
        <div className="flex-1">
          <div className="text-[13px] font-medium">{product.title}</div>
          <div className="text-[11px] text-gray-500">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</div>
        </div>
      </div>
      <button type="button" onClick={onRemove} className="w-[28px] h-[28px] rounded-full flex items-center justify-center" style={{ background: '#fff4f8', border: 'none' }}>
        <TimesSvg />
      </button>
    </div>
  )
}

// Product Add Dropdown with image preview
function ProductAddDropdown({ products, selectedIds, onAdd, placeholder }) {
  const [search, setSearch] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  const filteredProducts = products.filter(p =>
    !selectedIds.includes(p._id) &&
    (!search || p.title?.toLowerCase().includes(search.toLowerCase()))
  )

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (product) => {
    onAdd(product._id)
    setSearch('')
    setIsOpen(false)
  }

  return (
    <div className="mt-3" ref={dropdownRef}>
      <div className="relative">
        <div
          className="w-full px-3 py-[6px] text-[12px] text-[#575b6a] cursor-pointer flex items-center justify-between"
          style={{ border: '1px solid #e4e5eb', borderRadius: 4, background: '#fff' }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{search || placeholder}</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
            <div className="sticky top-0 bg-white p-2 border-b">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full px-2 py-1 text-xs border border-gray-200 rounded"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            {filteredProducts.length === 0 ? (
              <div className="p-3 text-center text-xs text-gray-400">No products found</div>
            ) : (
              filteredProducts.map(product => (
                <div
                  key={product._id}
                  className="flex items-center gap-2 p-2 hover:bg-gray-50 cursor-pointer border-b"
                  onClick={() => handleSelect(product)}
                >
                  <img src={product.image || PH} alt={product.title} className="w-8 h-8 object-cover rounded" onError={e => { e.target.src = PH }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate">{product.title}</div>
                    <div className="text-[10px] text-gray-500">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// Banner2 specific row
function Banner2Row({ imgUrl, imgSmallUrl, linkUrl, onImgChange, onImgSmallChange, onLinkChange, onRemove, uploadingImg, uploadingImgSmall }) {
  return (
    <div className="p-3 mb-3" style={{ border: '1px dashed #e4e5eb' }}>
      <div className="flex flex-wrap gap-[5px]">
        <div className="flex-[0_0_auto] w-full md:w-[33%]">
          <ImgUpload
            label="Banner"
            value={imgUrl}
            uploading={uploadingImg}
            onFileChange={onImgChange}
            onRemove={() => onImgChange(null, true)}
          />
        </div>
        <div className="flex-[0_0_auto] w-full md:w-[33%]">
          <ImgUpload
            label="Banner for Small device"
            value={imgSmallUrl}
            uploading={uploadingImgSmall}
            onFileChange={onImgSmallChange}
            onRemove={() => onImgSmallChange(null, true)}
          />
        </div>
        <div className="flex-1 min-w-0">
          <label className="text-[13px] font-medium text-[#232734] mb-2 block">Links</label>
          <input type="text" className="w-full px-3 py-[6px] text-[12px] text-[#575b6a]" style={{ border: '1px solid #e4e5eb', borderRadius: 4 }} placeholder="http://" value={linkUrl} onChange={onLinkChange} />
        </div>
        <div className="shrink-0 flex items-end pb-[2px]">
          <button type="button" onClick={onRemove} className="w-[28px] h-[28px] rounded-full flex items-center justify-center" style={{ background: '#fff4f8', border: 'none' }}>
            <TimesSvg />
          </button>
        </div>
      </div>
    </div>
  )
}

// Add New button
function AddNewBtn({ onClick, disabled = false }) {
  return (
    <div className="mb-4">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="w-full flex items-center justify-center gap-2 py-3 text-[14px] text-[#232734] disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ border: '1px solid #e4e5eb', background: '#fcfcfc', borderRadius: 0 }}
      >
        <PlusCircleSvg />
        <span>Add New</span>
      </button>
    </div>
  )
}

// Save button
function SaveBtn({ saving, onClick }) {
  return (
    <div className="mt-4 text-right">
      <button
        type="button"
        onClick={onClick}
        disabled={saving}
        className="text-white text-[14px] font-bold px-6 py-[10px] rounded-[6px] disabled:opacity-60"
        style={{ background: '#19c553', boxShadow: '0 4px 12px rgba(25,197,83,0.3)', minWidth: 230 }}
      >
        {saving ? <><Spin /> Saving...</> : 'Save'}
      </button>
    </div>
  )
}

// TAB CONTENTS

function HomeSliderTab({ data, onUpdate, saving }) {
  const [uploading, setUploading] = useState({})

  const uploadImg = async (file, index) => {
    setUploading(p => ({ ...p, [index]: true }))
    const fd = new FormData()
    fd.append('image', file)
    try {
      const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: fd })
      if (!res.ok) throw new Error()
      const { url } = await res.json()
      const newData = [...data]
      newData[index] = { ...newData[index], img: url }
      onUpdate(newData, false)
    } catch {
      alert('Image upload failed')
    } finally {
      setUploading(p => ({ ...p, [index]: false }))
    }
  }

  const updateLink = (index, link) => {
    const newData = [...data]
    newData[index] = { ...newData[index], link }
    onUpdate(newData, false)
  }

  const removeRow = (index) => {
    const newData = data.filter((_, i) => i !== index)
    onUpdate(newData, false)
  }

  const addRow = () => {
    onUpdate([...data, { img: '', link: 'https://codecanyon.net/item/active-ecommerce-cms/23471405' }], false)
  }

  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <div className="flex gap-2 mb-8 text-[11px]">
          <div className="shrink-0 mt-[1px]"><InfoSvg /></div>
          <div className="text-[#9da3ae]">
            <div className="mb-[6px]">Minimum dimensions required: 554px width X 516px height.</div>
            <div>We have limited banner height to maintain UI. We had to crop from both left &amp; right side in view for different devices to make it responsive. Before designing banner keep these points in mind.</div>
          </div>
        </div>

        <div>
          {data.map((row, idx) => (
            <SliderRow
              key={idx}
              imgUrl={row.img}
              linkUrl={row.link}
              uploading={uploading[idx]}
              onImgChange={e => e.target.files[0] && uploadImg(e.target.files[0], idx)}
              onLinkChange={e => updateLink(idx, e.target.value)}
              onRemove={() => removeRow(idx)}
            />
          ))}
        </div>

        <AddNewBtn onClick={addRow} />
      </div>
      <SaveBtn saving={saving} onClick={() => onUpdate(data, true)} />
    </div>
  )
}

function FlashSaleTab({ selectedDealId, flashDeals, onSelect, saving }) {
  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <div className="mb-4">
          <label className="block text-[13px] font-medium text-[#232734] mb-[6px]">
            Select Flash Sale
          </label>
          <div className="relative">
            <select
              className="w-full px-3 py-[6px] text-[12px] text-[#575b6a]"
              style={{ 
                border: '1px solid #e4e5eb', 
                borderRadius: 4,
                background: '#fff',
                cursor: 'pointer'
              }}
              value={selectedDealId ?? ''}
              onChange={(e) => onSelect(e.target.value === '' ? null : Number(e.target.value), false)}
            >
              <option value="">Select Flash Sale</option>
              {flashDeals.map(deal => (
                <option key={deal.id} value={deal.id}>
                  Deal #{deal.id} — ends {new Date(deal.end).toLocaleString()} ({deal.discountPercent}% off)
                </option>
              ))}
            </select>
          </div>
          <div className="text-[11px] text-[#9da3ae] mt-1">
            Choose a flash sale to display on the homepage.
          </div>
          {selectedDealId !== null && (() => {
            const deal = flashDeals.find(d => d.id === selectedDealId)
            if (!deal) return null
            return (
              <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="text-xs font-semibold text-blue-700">Selected Deal Preview</p>
                <div className="flex items-center gap-3 mt-2">
                  {deal.img ? (
                    <img src={deal.img} alt={`Deal #${deal.id}`} className="w-24 h-16 object-cover rounded-lg" onError={e => { e.target.src = PH }} />
                  ) : (
                    <div className="w-24 h-16 bg-gray-100 rounded-lg flex items-center justify-center"><span className="text-xs text-gray-400">No image</span></div>
                  )}
                  <div className="text-xs text-gray-600">
                    <p><span className="font-medium">Ends:</span> {new Date(deal.end).toLocaleString()}</p>
                    <p><span className="font-medium">Discount:</span> {deal.discountPercent}%</p>
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      </div>
      <SaveBtn saving={saving} onClick={() => onSelect(selectedDealId, true)} />
    </div>
  )
}

function Banner1Tab({ data, onUpdate, saving }) {
  const [uploading, setUploading] = useState({})

  const uploadImg = async (file, index) => {
    setUploading(p => ({ ...p, [index]: true }))
    const fd = new FormData()
    fd.append('image', file)
    try {
      const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: fd })
      if (!res.ok) throw new Error()
      const { url } = await res.json()
      const newData = [...data]
      newData[index] = { ...newData[index], img: url }
      onUpdate(newData, false)
    } catch {
      alert('Image upload failed')
    } finally {
      setUploading(p => ({ ...p, [index]: false }))
    }
  }

  const updateLink = (index, link) => {
    const newData = [...data]
    newData[index] = { ...newData[index], link }
    onUpdate(newData, false)
  }

  const removeRow = (index) => {
    const newData = data.filter((_, i) => i !== index)
    onUpdate(newData, false)
  }

  const addRow = () => {
    if (data.length >= 3) return
    onUpdate([...data, { img: '', link: 'https://demo.activeitzone.com/ecommerce/flash-deals' }], false)
  }

  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <label className="text-[13px] font-medium text-[#232734] mb-0 block">Banner &amp; Links (Max 3)</label>
        <div className="text-[12px] text-[#9da3ae] mb-3">Minimum dimensions required: 436px width X 240px height.</div>
        {data.map((row, idx) => (
          <SliderRow
            key={idx}
            imgUrl={row.img}
            linkUrl={row.link}
            uploading={uploading[idx]}
            onImgChange={e => e.target.files[0] && uploadImg(e.target.files[0], idx)}
            onLinkChange={e => updateLink(idx, e.target.value)}
            onRemove={() => removeRow(idx)}
          />
        ))}
        {data.length < 3 && <AddNewBtn onClick={addRow} />}
      </div>
      <SaveBtn saving={saving} onClick={() => onUpdate(data, true)} />
    </div>
  )
}

function Banner2Tab({ data, onUpdate, saving }) {
  const [uploading, setUploading] = useState({ img: {}, imgSmall: {} })

  const uploadImg = async (file, index, type) => {
    setUploading(p => ({ ...p, [type]: { ...p[type], [index]: true } }))
    const fd = new FormData()
    fd.append('image', file)
    try {
      const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: fd })
      if (!res.ok) throw new Error()
      const { url } = await res.json()
      const newData = [...data]
      newData[index] = { ...newData[index], [type === 'img' ? 'img' : 'imgSmall']: url }
      onUpdate(newData, false)
    } catch {
      alert('Image upload failed')
    } finally {
      setUploading(p => ({ ...p, [type]: { ...p[type], [index]: false } }))
    }
  }

  const updateLink = (index, link) => {
    const newData = [...data]
    newData[index] = { ...newData[index], link }
    onUpdate(newData, false)
  }

  const removeImg = (index, type) => {
    const newData = [...data]
    newData[index] = { ...newData[index], [type === 'img' ? 'img' : 'imgSmall']: '' }
    onUpdate(newData, false)
  }

  const removeRow = (index) => {
    const newData = data.filter((_, i) => i !== index)
    onUpdate(newData, false)
  }

  const addRow = () => {
    onUpdate([...data, { img: '', imgSmall: '', link: '' }], false)
  }

  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <label className="text-[13px] font-medium text-[#232734] mb-0 block">Banner &amp; Links (Max 3)</label>
        <div className="text-[12px] text-[#9da3ae]">Minimum dimensions required For Large Screen: 1370px width X 420px height (If use a single banner).</div>
        <div className="text-[12px] text-[#9da3ae] mb-3">Minimum dimensions required For Small Screen: 436px width X 443px height. (If use a single banner).</div>
        {data.map((row, idx) => (
          <Banner2Row
            key={idx}
            imgUrl={row.img}
            imgSmallUrl={row.imgSmall}
            linkUrl={row.link}
            uploadingImg={uploading.img[idx]}
            uploadingImgSmall={uploading.imgSmall[idx]}
            onImgChange={(e, isRemove) => isRemove ? removeImg(idx, 'img') : e.target.files[0] && uploadImg(e.target.files[0], idx, 'img')}
            onImgSmallChange={(e, isRemove) => isRemove ? removeImg(idx, 'imgSmall') : e.target.files[0] && uploadImg(e.target.files[0], idx, 'imgSmall')}
            onLinkChange={e => updateLink(idx, e.target.value)}
            onRemove={() => removeRow(idx)}
          />
        ))}
        <AddNewBtn onClick={addRow} />
      </div>
      <SaveBtn saving={saving} onClick={() => onUpdate(data, true)} />
    </div>
  )
}

function AuctionTab({ selectedIds, products, onUpdate, saving }) {
  const selectedProducts = selectedIds.map(id => products.find(p => p._id === id)).filter(p => p)

  const addProduct = (productId) => {
    if (!selectedIds.includes(productId)) {
      onUpdate([...selectedIds, productId], false)
    }
  }

  const removeProduct = (productId) => {
    onUpdate(selectedIds.filter(id => id !== productId), false)
  }

  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <label className="text-[13px] font-medium text-[#232734] mb-2 block">Select Auction Products</label>
        
        {selectedProducts.map(product => (
          <ProductSelectorRow key={product._id} product={product} onRemove={() => removeProduct(product._id)} />
        ))}

        <ProductAddDropdown
          products={products}
          selectedIds={selectedIds}
          onAdd={addProduct}
          placeholder="Add Auction Product"
        />
      </div>
      <SaveBtn saving={saving} onClick={() => onUpdate(selectedIds, true)} />
    </div>
  )
}

function ClassifiedsTab({ selectedIds, products, onUpdate, saving }) {
  const selectedProducts = selectedIds.map(id => products.find(p => p._id === id)).filter(p => p)

  const addProduct = (productId) => {
    if (!selectedIds.includes(productId)) {
      onUpdate([...selectedIds, productId], false)
    }
  }

  const removeProduct = (productId) => {
    onUpdate(selectedIds.filter(id => id !== productId), false)
  }

  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <label className="text-[13px] font-medium text-[#232734] mb-2 block">Select Classifieds</label>
        
        {selectedProducts.map(product => (
          <ProductSelectorRow key={product._id} product={product} onRemove={() => removeProduct(product._id)} />
        ))}

        <ProductAddDropdown
          products={products}
          selectedIds={selectedIds}
          onAdd={addProduct}
          placeholder="Add Classified Product"
        />
      </div>
      <SaveBtn saving={saving} onClick={() => onUpdate(selectedIds, true)} />
    </div>
  )
}

function NewestPreorderTab({ selectedIds, products, onUpdate, saving }) {
  const selectedProducts = selectedIds.map(id => products.find(p => p._id === id)).filter(p => p)

  const addProduct = (productId) => {
    if (!selectedIds.includes(productId)) {
      onUpdate([...selectedIds, productId], false)
    }
  }

  const removeProduct = (productId) => {
    onUpdate(selectedIds.filter(id => id !== productId), false)
  }

  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <label className="text-[13px] font-medium text-[#232734] mb-2 block">Select Newest Preorder Products</label>
        
        {selectedProducts.map(product => (
          <ProductSelectorRow key={product._id} product={product} onRemove={() => removeProduct(product._id)} />
        ))}

        <ProductAddDropdown
          products={products}
          selectedIds={selectedIds}
          onAdd={addProduct}
          placeholder="Add Preorder Product"
        />
      </div>
      <SaveBtn saving={saving} onClick={() => onUpdate(selectedIds, true)} />
    </div>
  )
}

function AllProductsTab({ selectedIds, products, onUpdate, saving }) {
  const [search, setSearch] = useState('')
  const [maxItems, setMaxItems] = useState(24)

  const filteredProducts = products.filter(p =>
    (!search || p.title?.toLowerCase().includes(search.toLowerCase()))
  )

  const toggleProduct = (productId) => {
    if (selectedIds.includes(productId)) {
      onUpdate(selectedIds.filter(id => id !== productId), false)
    } else {
      if (selectedIds.length >= maxItems) {
        alert(`Maximum ${maxItems} products allowed`)
        return
      }
      onUpdate([...selectedIds, productId], false)
    }
  }

  const isSelected = (productId) => selectedIds.includes(productId)

  return (
    <div className="bg-white p-3 md:p-8">
      <div className="w-full">
        <div className="flex items-center justify-between mb-4">
          <label className="text-[13px] font-medium text-[#232734]">
            All Products Grid <span className="text-gray-400">({selectedIds.length} / {maxItems} selected)</span>
          </label>
          <div>
            <label className="text-[12px] text-gray-500 mr-2">Max items:</label>
            <select
              value={maxItems}
              onChange={(e) => setMaxItems(Number(e.target.value))}
              className="px-2 py-1 text-xs border border-gray-200 rounded"
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={36}>36</option>
              <option value={48}>48</option>
            </select>
          </div>
        </div>

        <div className="relative mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by title..."
            className="w-full px-3 py-[6px] text-[12px] text-[#575b6a]"
            style={{ border: '1px solid #e4e5eb', borderRadius: 4 }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto p-1">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center text-gray-400 py-8">No products found</div>
          ) : (
            filteredProducts.map(product => (
              <div
                key={product._id}
                className={`p-2 rounded-lg border cursor-pointer transition-all ${isSelected(product._id) ? 'border-[#19c553] bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
                onClick={() => toggleProduct(product._id)}
              >
                <div className="flex gap-2">
                  <img src={product.image || PH} alt={product.title} className="w-12 h-12 object-cover rounded" onError={e => { e.target.src = PH }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate">{product.title}</div>
                    <div className="text-[11px] text-gray-500">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</div>
                    {product.category && <div className="text-[10px] text-gray-400 truncate">{product.category}</div>}
                  </div>
                  {isSelected(product._id) && (
                    <div className="text-[#19c553]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <SaveBtn saving={saving} onClick={() => onUpdate(selectedIds, true)} />
    </div>
  )
}
