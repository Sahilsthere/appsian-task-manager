using Microsoft.AspNetCore.Mvc;
using TaskManagerApi.Models;
using TaskManagerApi.Services;

namespace TaskManagerApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly TaskService _service;

        public TasksController(TaskService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult GetAll() => Ok(_service.GetAll());

        [HttpPost]
        public IActionResult Add(TaskItem task) => Ok(_service.Add(task));

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            if (_service.Delete(id)) return NoContent();
            return NotFound();
        }

        [HttpPut("{id}/toggle")]
        public IActionResult Toggle(int id)
        {
            if (_service.ToggleComplete(id)) return NoContent();
            return NotFound();
        }
    }
}
