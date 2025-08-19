import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UsersService],
    });
    service = TestBed.inject(UsersService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should make an HTTP GET request to load users', () => {
    const mockUsers : any[] = [];
    service.loadUser().subscribe((users) => {
      expect(users).toEqual(mockUsers);
    });
    const req = httpTestingController.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });

  it('should set the correct headers in the HTTP request', () => {
    service.loadUser().subscribe();
    const req = httpTestingController.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(req.request.headers.get('Content-Type')).toEqual('application/json');
    expect(req.request.headers.get('Accept')).toEqual('application/json');
    expect(req.request.headers.get('Access-Control-Allow-Methods')).toEqual('GET,POST,PUT,DELETE');
    expect(req.request.headers.get('Authorization')).toEqual('');
    req.flush([]);
  });
  afterEach(() => {
    httpTestingController.verify();
  });
  
});
