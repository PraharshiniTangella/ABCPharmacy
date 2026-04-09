using ABCPharmacy.API.DTOs;
using ABCPharmacy.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace ABCPharmacy.API.Controllers
{
    [ApiController]
    [Route("api/medicines")]
    public class MedicinesController : ControllerBase
    {
        private readonly IMedicineService _service;

        public MedicinesController(IMedicineService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var result = await _service.GetAllAsync();
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] MedicineDto dto)
        {
            await _service.AddAsync(dto);
            return Ok();
        }
    }
}
